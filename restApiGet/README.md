# Rest API GET Example (simple)

فایل‌های نمونه:

- data/users.json — لیست 100 کاربر ساختگی
- server.js — سرور Express با دو مسیر GET
- public/index.html — یک UI ساده برای نمایش لیست

مسیرهای API و توضیحات:

1) GET /users
- توضیح: دریافت کل لیست کاربران
- خروجی: آرایه JSON شامل همه اشیاء کاربر (200 OK)

2) GET /users/:id
- توضیح: دریافت یک کاربر بر اساس `id`
- خروجی: شیء JSON کاربر (200 OK) یا خطای 404 اگر پیدا نشود

نحوه اجرا:

```bash
npm install
npm start
# سپس در مرورگر باز کنید: http://localhost:3000
```
