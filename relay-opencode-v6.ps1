# relay-opencode-v3.ps1 (v2 + diagnosis: semua output dicatat ke berkas log,
# jendela tidak langsung tertutup bila ada ERROR, dan port 5000 diperiksa dulu)
# Perbaikan body POST dari v2 tetap dipertahankan.
# Relay kecil untuk Muse -> Opencode.
# Menerima request HTTP di IP Tailscale komputer ini, meneruskannya ke
# server Opencode lokal (http://localhost:4096) dengan header Authorization
# yang dihitung dari $env:OPENCODE_SERVER_PASSWORD di komputer ini.
# Password tidak pernah keluar dari komputer ini. Relay hanya bisa dijangkau
# dari jaringan Tailscale (IP tailnet di bawah), bukan dari internet umum.
#
# Cara menjalankan (PowerShell sebagai Administrator):
#   Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
#   $env:OPENCODE_SERVER_PASSWORD="KATA_SANDI"
#   .\relay-opencode-v3.ps1
# Biarkan jendela ini tetap terbuka selama relay dibutuhkan.
# Berhenti dengan Ctrl+C. (Hentikan relay versi lama dulu dengan Ctrl+C.)
# Semua yang tampil di jendela ini juga dicatat ke:
#   $HOME\Downloads\relay-opencode.log
# Jadi kalau jendela tertutup sendiri, isi berkas log itu yang dikirim ke Sayang.

$ListenIP   = "100.99.226.94"
$ListenPort = 5000
$TargetBase = "http://localhost:4096"

# Windows PowerShell 5.1 tidak memuat System.Net.Http secara bawaan —
# tanpa baris ini, New-Object HttpClient gagal (TypeNotFound).
Add-Type -AssemblyName System.Net.Http

# Catat semua output ke berkas log, supaya ERROR tetap bisa dibaca
# meskipun jendela PowerShell tertutup sendiri (mis. dijalankan klik ganda).
$logFile = Join-Path $HOME "Downloads\relay-opencode.log"
try { Start-Transcript -Path $logFile -Append -ErrorAction Stop | Out-Null } catch { }

$password = $env:OPENCODE_SERVER_PASSWORD
if ([string]::IsNullOrEmpty($password)) {
    Write-Host "ERROR: OPENCODE_SERVER_PASSWORD belum diisi." -ForegroundColor Red
    Write-Host 'Jalankan dulu: $env:OPENCODE_SERVER_PASSWORD="KATA_SANDI"' -ForegroundColor Yellow
    Write-Host "Log tersimpan di: $logFile" -ForegroundColor Yellow
    Read-Host "Tekan Enter untuk menutup jendela ini"
    try { Stop-Transcript | Out-Null } catch { }
    exit 1
}
$basic = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes("opencode:$password"))
$authHeader = "Basic $basic"

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://" + $ListenIP + ":" + $ListenPort + "/")
$listener.Prefixes.Add("http://localhost:" + $ListenPort + "/")

# Periksa dulu: kalau port 5000 sudah dipakai, kemungkinan relay lama
# masih jalan — hentikan dulu jendela relay lama itu (Ctrl+C).
$alreadyListening = Get-NetTCPConnection -LocalPort $ListenPort -State Listen -ErrorAction SilentlyContinue
if ($alreadyListening) {
    Write-Host "PERINGATAN: port $ListenPort sudah dipakai sesuatu (kemungkinan relay lama masih jalan)." -ForegroundColor Yellow
    Write-Host "Hentikan dulu relay lama itu dengan Ctrl+C di jendelanya, lalu jalankan lagi script ini." -ForegroundColor Yellow
    Write-Host "Log tersimpan di: $logFile" -ForegroundColor Yellow
    Read-Host "Tekan Enter untuk menutup jendela ini"
    try { Stop-Transcript | Out-Null } catch { }
    exit 1
}

try {
    $listener.Start()
} catch {
    Write-Host "ERROR: tidak bisa mendengarkan di http://$ListenIP`:$ListenPort/ ($($_.Exception.Message))" -ForegroundColor Red
    Write-Host "Jalankan PowerShell sebagai Administrator, lalu coba lagi." -ForegroundColor Yellow
    Write-Host "Log tersimpan di: $logFile" -ForegroundColor Yellow
    Read-Host "Tekan Enter untuk menutup jendela ini"
    try { Stop-Transcript | Out-Null } catch { }
    exit 1
}
Write-Host "Relay Opencode jalan di http://$ListenIP`:$ListenPort/ -> $TargetBase"
Write-Host "Tekan Ctrl+C untuk berhenti."

$client = New-Object System.Net.Http.HttpClient
$client.Timeout = [TimeSpan]::FromMinutes(20)

try {
    while ($listener.IsListening) {
        $ctx = $null
        try {
            $ctx = $listener.GetContext()
            $req = $ctx.Request
            $res = $ctx.Response
            $sent = $false
            $path = $req.Url.PathAndQuery
            $stamp = (Get-Date).ToString("HH:mm:ss")
            Write-Host "$stamp TERIMA $($req.HttpMethod) $path (http $($req.ProtocolVersion), keepalive=$($req.KeepAlive))"
            try {
                if ($path -like "/api/event*") {
                    $body = [Text.Encoding]::UTF8.GetBytes('{"error":"SSE streaming tidak didukung relay"}')
                    $res.StatusCode = 501
                    $res.ContentType = "application/json"
                    $res.ContentLength64 = $body.Length
                    $res.OutputStream.Write($body, 0, $body.Length)
                    $sent = $true
                    Write-Host "$stamp $($req.HttpMethod) $path -> 501"
                    continue
                }
                $target = "$TargetBase$path"
                $method = New-Object System.Net.Http.HttpMethod($req.HttpMethod)
                $fwd = New-Object System.Net.Http.HttpRequestMessage($method, $target)
                $fwd.Headers.Add("Authorization", $authHeader)
                if ($req.HasEntityBody) {
                    $ms = New-Object System.IO.MemoryStream
                    $req.InputStream.CopyTo($ms)
                    $contentBytes = $ms.ToArray()
                    $content = New-Object System.Net.Http.ByteArrayContent(,$contentBytes)
                    if ($req.ContentType) {
                        $content.Headers.ContentType = [System.Net.Http.Headers.MediaTypeHeaderValue]::Parse($req.ContentType)
                    }
                    $fwd.Content = $content
                }
                $resp = $client.SendAsync($fwd).Result
                Write-Host "$stamp $($req.HttpMethod) $path -> jawaban diterima: resp null? $($null -eq $resp), status=$($resp.StatusCode), angka=$([int]$resp.StatusCode)"
                $code = 200
                try { $code = [int]$resp.StatusCode } catch { $code = 200 }
                if ($code -lt 100 -or $code -gt 999) { $code = 502 }
                $res.StatusCode = $code
                $respBytes = $resp.Content.ReadAsByteArrayAsync().Result
                $ct = $resp.Content.Headers.ContentType
                if ($ct) { $res.ContentType = $ct.ToString() }
                $res.ContentLength64 = $respBytes.Length
                if ($respBytes.Length -gt 0) {
                    $res.OutputStream.Write($respBytes, 0, $respBytes.Length)
                }
                $sent = $true
                Write-Host "$stamp $($req.HttpMethod) $path -> $code"
            } catch {
                Write-Host "$stamp $($req.HttpMethod) $path -> ERROR DALAM PROSES: $($_.Exception.ToString())" -ForegroundColor Red
                if (-not $sent) {
                    try {
                        $safeMsg = $_.Exception.Message -replace '"', ''
                        $body = [Text.Encoding]::UTF8.GetBytes('{"error":"relay gagal: ' + $safeMsg + '"}')
                        $res.StatusCode = 502
                        $res.ContentType = "application/json"
                        $res.ContentLength64 = $body.Length
                        $res.OutputStream.Write($body, 0, $body.Length)
                        $sent = $true
                    } catch {
                        Write-Host "$stamp $($req.HttpMethod) $path -> GAGAL KIRIM 502: $($_.Exception.Message)" -ForegroundColor Red
                    }
                }
            } finally {
                try { $res.OutputStream.Close() } catch { }
            }
        } catch {
            Write-Host "ERROR LOOP: $($_.Exception.ToString())" -ForegroundColor Red
        }
    }
} finally {
    $listener.Stop()
    $client.Dispose()
    try { Stop-Transcript | Out-Null } catch { }
}
