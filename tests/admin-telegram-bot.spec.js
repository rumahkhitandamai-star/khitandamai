const { test, expect } = require('@playwright/test');
const path = require('path');

test.describe('Admin Setting: Bot Telegram (Token & Status)', () => {
  const filePath = 'file://' + path.resolve(__dirname, '../asset/Index.html').replace(/\\/g, '/');
  const botStatus = {
    tokenConfigured: true,
    tokenMasked: '8582652009:••••••',
    adminChatId: '8746493929',
    adminPhone: '081222531978',
    webhookSecretSet: true,
    bot: { id: 8582652009, username: 'khitandamai_bot', firstName: 'adminkhitandamai' },
    webhook: {
      url: 'https://script.google.com/macros/s/AKfycbweX/exec',
      pending: 0,
      lastErrorDate: 0,
      lastErrorMessage: '',
      maxConnections: 40
    },
    error: null
  };
  let savedTokenPayload = null;
  let testSendCalled = false;

  test.beforeEach(async ({ page }) => {
    savedTokenPayload = null;
    testSendCalled = false;

    await page.route(/script\.google\.com/, async (route) => {
      const request = route.request();
      const url = request.url();

      if (request.method() === 'POST') {
        let payload = {};
        try {
          payload = JSON.parse(request.postData() || '{}');
        } catch (e) {}

        if (payload.action === 'saveTelegramToken') {
          savedTokenPayload = payload;
          return route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
              status: 'success',
              message: 'Token Bot Telegram @khitandamai_bot tersimpan dan webhook berhasil didaftarkan ulang.',
              data: { status: botStatus, webhook: { success: true } }
            })
          });
        }

        if (payload.action === 'login') {
          return route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
              status: 'success',
              data: {
                no: 1,
                username: 'denluckyman@gmail.com',
                nama: 'Super Admin',
                role: 'Super Admin',
                otorisasi: '',
                token: 'mock-valid-token'
              }
            })
          });
        }

        return route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ status: 'success', data: payload.data || {} })
        });
      }

      if (url.includes('action=getKunjungan')) {
        return route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ status: 'success', data: [] })
        });
      }

      if (url.includes('action=getTelegramBotStatus')) {
        return route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ status: 'success', message: 'Status Bot Telegram', data: botStatus })
        });
      }

      if (url.includes('action=testTelegramNotification')) {
        testSendCalled = true;
        return route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ status: 'success', message: 'Hasil pengiriman notifikasi Telegram' })
        });
      }

      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          status: 'success',
          data: {
            settings: {},
            bookings: [],
            kunjungan: [],
            users: [],
            list: [],
            history: []
          }
        })
      });
    });

    await page.addInitScript(() => {
      localStorage.setItem('kd_admin_user', JSON.stringify({
        no: 1,
        username: 'denluckyman@gmail.com',
        nama: 'Super Admin',
        role: 'Super Admin',
        otorisasi: '',
        token: 'mock-valid-token'
      }));
    });
  });

  test('Verify Sub-Menu Bot Telegram: status, simpan token, dan uji kirim', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(filePath + '#/admin', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(500);

    // Buka tab Setting
    const settingMenuBtn = page.locator('aside nav button').filter({ hasText: 'Setting' }).first();
    await expect(settingMenuBtn).toBeVisible({ timeout: 15000 });
    await settingMenuBtn.click();
    await page.waitForTimeout(500);

    // Chips sub-menu Setting harus memuat menu "Bot Telegram"
    const telegramChip = page.locator('button:has-text("Bot Telegram")').first();
    await expect(telegramChip).toBeVisible();
    await telegramChip.click();
    await page.waitForTimeout(500);

    // Section Bot Telegram tampil
    const heading = page.locator('h4:has-text("Bot Telegram (@khitandamai_bot)")');
    await expect(heading).toBeVisible();

    // Elemen kontrol utama
    const tokenInput = page.locator('input[placeholder^="123456789"]');
    await expect(tokenInput).toBeVisible();
    await expect(page.locator('button:has-text("Simpan Token")')).toBeVisible();
    await expect(page.locator('button:has-text("Cek Status")')).toBeVisible();
    await expect(page.locator('button:has-text("Uji Kirim")')).toBeVisible();

    // Kartu status live terisi dari backend
    await expect(page.locator('text=@khitandamai_bot').first()).toBeVisible();
    await expect(page.locator('text=8582652009:••••••').first()).toBeVisible();
    await expect(page.locator('span:has-text("TERHUBUNG")').first()).toBeVisible();

    // Tombol simpan aktif hanya setelah token diisi
    const saveBtn = page.locator('button:has-text("Simpan Token")');
    await expect(saveBtn).toBeDisabled();
    await tokenInput.fill('8582652009:AAGStIbTPe1UN44Z9HYemVWXB0ejhj9J6j8');
    await expect(saveBtn).toBeEnabled();

    // Simpan token
    await saveBtn.click();
    await page.waitForTimeout(800);
    expect(savedTokenPayload).not.toBeNull();
    expect(savedTokenPayload.action).toBe('saveTelegramToken');
    expect(savedTokenPayload.token).toBe('mock-valid-token');
    expect(savedTokenPayload.data.botToken).toBe('8582652009:AAGStIbTPe1UN44Z9HYemVWXB0ejhj9J6j8');

    // Input dibersihkan setelah tersimpan (token tidak pernah ditampilkan ulang)
    await expect(tokenInput).toHaveValue('');

    // Uji kirim pesan
    await page.locator('button:has-text("Uji Kirim")').click();
    await page.waitForTimeout(600);
    expect(testSendCalled).toBe(true);

    // Tidak ada error kritis di konsol
    expect(consoleErrors.filter(e => !e.includes('favicon') && !e.includes('Chart is not defined'))).toHaveLength(0);
  });
});
