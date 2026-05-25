# UI Design Principles — راهنمای کیفیت بصری

این فایل وقتی باز می‌شه که داری روی **هر صفحه یا کامپوننت UI** کار می‌کنی. هدف: هر صفحه باید حس **یه product حرفه‌ای** بده، نه یه فرم خشک.

## 🎯 قانون طلایی

**هیچ صفحه‌ای نباید فقط یه فرم/جدول وسط صفحه‌ی خالی باشه.** هر صفحه باید حداقل ۳ بخش داشته باشه:
1. **Header / Hero** — context، عنوان جذاب، شاید یه image یا decoration
2. **Main content** — فرم/لیست/dashboard با cards و spacing درست
3. **Footer / CTA / context message** — لینک به جاهای دیگه، help text، secondary action

## 🎨 Visual hierarchy

### Background
- ❌ `bg-white` خشک و خالی
- ✅ `bg-gradient-to-br from-background via-background to-muted/30`
- ✅ `bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.05),transparent_70%)]`
- ✅ یا یه `<div className="absolute inset-0 -z-10 bg-grid-slate-100/30 [mask-image:linear-gradient(to_bottom,white,transparent)]" />`

### Decoration / blob
هر صفحه‌ی auth یا landing باید یه **blob** یا decoration داشته باشه:
```tsx
<div className="absolute -top-40 -end-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl pointer-events-none -z-10" />
<div className="absolute -bottom-40 -start-40 h-80 w-80 rounded-full bg-secondary/10 blur-3xl pointer-events-none -z-10" />
```

### Spacing
- ❌ `p-4`, `py-8`
- ✅ `py-16 sm:py-24 lg:py-32`
- ✅ `px-4 sm:px-6 lg:px-8`
- بین sections: `space-y-12 sm:space-y-16`

### Typography
- Headlines: `text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight`
- Sub-headlines: `text-xl sm:text-2xl text-muted-foreground`
- Use `bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent` for highlight کلمات کلیدی

### Animations
- `animate-in fade-in slide-in-from-bottom-4 duration-700`
- `transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl`
- `group-hover:translate-x-1`

## 🧱 Patterns برای صفحه‌های رایج

### Login / Signup صفحه

❌ **بد** — فرم خشک وسط صفحه:
```tsx
<div className="flex min-h-screen items-center justify-center">
  <Card>
    <CardHeader><CardTitle>ورود</CardTitle></CardHeader>
    <CardContent><form>...</form></CardContent>
  </Card>
</div>
```

✅ **خوب** — split layout با value proposition:
```tsx
<div className="grid min-h-screen lg:grid-cols-2">
  {/* Left: branding + value */}
  <div className="relative hidden lg:flex flex-col justify-between bg-gradient-to-br from-primary via-primary/90 to-primary/70 p-12 text-primary-foreground overflow-hidden">
    <div className="absolute -top-20 -end-20 h-60 w-60 rounded-full bg-white/10 blur-3xl" />
    <div className="absolute bottom-0 start-0 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
    <Link href="/" className="relative text-2xl font-bold">نقطه</Link>
    <div className="relative space-y-6">
      <h1 className="text-4xl font-bold leading-tight">به جامعه ما خوش اومدی 👋</h1>
      <p className="text-lg text-primary-foreground/90">با ثبت‌نام در نقطه، به ابزارهای حرفه‌ای ساخت وبسایت دسترسی پیدا می‌کنی</p>
      <ul className="space-y-3">
        <li className="flex items-center gap-3"><Check className="h-5 w-5" /> ساخت وبسایت در ۵ دقیقه</li>
        <li className="flex items-center gap-3"><Check className="h-5 w-5" /> هاست رایگان</li>
        <li className="flex items-center gap-3"><Check className="h-5 w-5" /> پشتیبانی ۲۴/۷</li>
      </ul>
    </div>
    <p className="relative text-sm text-primary-foreground/70">© 2026 نقطه. ساخته شده با ❤️</p>
  </div>

  {/* Right: form */}
  <div className="flex flex-col items-center justify-center p-6 sm:p-12">
    <div className="mx-auto w-full max-w-sm space-y-8">
      <div className="space-y-2 text-center lg:text-start">
        <Link href="/" className="lg:hidden text-2xl font-bold">نقطه</Link>
        <h2 className="text-3xl font-bold tracking-tight">ورود به حساب</h2>
        <p className="text-muted-foreground">ایمیل و رمز عبور خود را وارد کنید</p>
      </div>
      <form className="space-y-4">
        {/* shadcn form fields here */}
        <Button className="w-full" size="lg">ورود</Button>
      </form>
      <div className="relative">
        <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">یا</span>
        </div>
      </div>
      <p className="text-center text-sm text-muted-foreground">
        حساب نداری؟{" "}
        <Link href="/signup" className="font-medium text-primary hover:underline">ثبت‌نام کن</Link>
      </p>
    </div>
  </div>
</div>
```

### Products / Listing صفحه

❌ **بد**:
```tsx
{products.map(p => <Card key={p.id}>{p.name} - {p.price}</Card>)}
```

✅ **خوب** — hero + grid با image placeholders:
```tsx
<div className="min-h-screen">
  {/* Hero */}
  <section className="relative overflow-hidden border-b bg-gradient-to-b from-primary/5 via-background to-background py-16 sm:py-24">
    <div className="absolute inset-0 -z-10 bg-grid-slate-100/30 [mask-image:radial-gradient(ellipse_at_center,white,transparent_70%)]" />
    <div className="mx-auto max-w-5xl px-6 text-center space-y-6">
      <Badge variant="secondary" className="mx-auto">۵+ محصول جدید</Badge>
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
        محصولات <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">آموزشی</span>
      </h1>
      <p className="mx-auto max-w-2xl text-lg sm:text-xl text-muted-foreground">
        بهترین دوره‌ها و قالب‌ها برای ساخت پروژه‌های واقعی
      </p>
    </div>
  </section>

  {/* Products grid */}
  <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p, i) => (
        <Card
          key={p.id}
          className="group relative overflow-hidden border-2 transition-all duration-300 hover:border-primary hover:shadow-xl hover:-translate-y-1"
          style={{ animationDelay: `${i * 50}ms` }}
        >
          {/* Image placeholder with gradient */}
          <div className="aspect-video bg-gradient-to-br from-primary/20 via-secondary/10 to-primary/5 relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-30 group-hover:opacity-50 group-hover:scale-110 transition-all duration-500">
              📚
            </div>
            <Badge className="absolute top-3 end-3">جدید</Badge>
          </div>
          <CardHeader>
            <CardTitle className="text-xl">{p.name}</CardTitle>
            <CardDescription className="line-clamp-2">{p.description}</CardDescription>
          </CardHeader>
          <CardFooter className="flex items-center justify-between border-t pt-4">
            <div className="space-y-0.5">
              <p className="text-2xl font-bold">{formatPrice(p.price)}</p>
              <p className="text-xs text-muted-foreground">یک‌بار خرید</p>
            </div>
            <Button onClick={() => handleBuy(p.id)} className="group/btn">
              خرید
              <ArrowLeft className="ms-2 h-4 w-4 group-hover/btn:-translate-x-1 transition-transform" />
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  </section>
</div>
```

### Dashboard صفحه

❌ **بد**:
```tsx
<div>سلام {user.email}<br/>سفارش‌ها: {orders.length}</div>
```

✅ **خوب** — sidebar + header + stats grid + recent activity:
```tsx
<div className="min-h-screen bg-muted/20">
  {/* Header */}
  <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
      <div>
        <h1 className="text-2xl font-bold">داشبورد</h1>
        <p className="text-sm text-muted-foreground">خوش آمدی، {user.email}</p>
      </div>
      <Button variant="outline" onClick={logout}>
        <LogOut className="me-2 h-4 w-4" /> خروج
      </Button>
    </div>
  </header>

  <main className="mx-auto max-w-7xl px-6 py-10 space-y-10">
    {/* Stats grid */}
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
        <CardHeader className="relative pb-2">
          <CardDescription>کل سفارش‌ها</CardDescription>
          <CardTitle className="text-3xl">{orders.length}</CardTitle>
        </CardHeader>
        <CardContent className="relative">
          <div className="flex items-center text-xs text-emerald-600">
            <TrendingUp className="me-1 h-3 w-3" /> +۱۲٪ نسبت به ماه قبل
          </div>
        </CardContent>
      </Card>
      {/* 3 more stat cards */}
    </div>

    {/* Recent orders table */}
    <Card>
      <CardHeader>
        <CardTitle>سفارش‌های اخیر</CardTitle>
        <CardDescription>۵ سفارش آخر شما</CardDescription>
      </CardHeader>
      <CardContent>
        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <ShoppingBag className="h-16 w-16 text-muted-foreground/30 mb-4" />
            <p className="text-lg font-medium">هنوز سفارشی نداری</p>
            <p className="text-sm text-muted-foreground mt-1">برو به صفحه محصولات و اولین خریدت رو انجام بده</p>
            <Button asChild className="mt-6">
              <Link href="/products">مشاهده محصولات</Link>
            </Button>
          </div>
        ) : (
          <Table>...</Table>
        )}
      </CardContent>
    </Card>
  </main>
</div>
```

## 🌗 Empty states

هیچ‌وقت "no data" نشون نده. همیشه یه empty state طراحی‌شده داشته باش:
- icon بزرگ (lucide-react)
- پیام humanize شده
- یه CTA که کاربر رو راهنمایی کنه

## 🎭 Loading states

❌ `Loading...`

✅ **Skeleton** که شکل واقعی محتوا رو شبیه‌سازی می‌کنه:
```tsx
{loading ? (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {[...Array(6)].map((_, i) => (
      <Card key={i}>
        <Skeleton className="aspect-video w-full" />
        <CardHeader>
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-full" />
        </CardHeader>
      </Card>
    ))}
  </div>
) : (
  // real content
)}
```

## ❌ Error states

```tsx
<Alert variant="destructive">
  <AlertCircle className="h-4 w-4" />
  <AlertTitle>خطا</AlertTitle>
  <AlertDescription>{error}. لطفاً دوباره تلاش کن.</AlertDescription>
</Alert>
```

## 📱 Mobile-first

هر design باید **اول mobile** دیده بشه. همیشه:
- `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`
- `text-2xl sm:text-3xl lg:text-4xl`
- `p-4 sm:p-6 lg:p-8`
- breakpoint های `sm` و `lg` رو فراموش نکن

## 🌙 Dark mode

shadcn theme variables الان صحیح هستن. فقط کافیه:
- `bg-background`, `text-foreground` (نه `bg-white`, `text-black`)
- `border-border`, `bg-muted`, `text-muted-foreground`
- gradient ها از `primary`, `secondary` استفاده کنن (نه hex hardcode)

## 🧰 shadcn components که اغلب فراموش می‌شن

| Component | کاربرد |
|---|---|
| `Skeleton` | loading state — همیشه استفاده کن |
| `Alert` + `AlertCircle` | error/info messages |
| `Badge` | tag، status، new label |
| `Avatar` | user profile |
| `Separator` | بخش‌بندی |
| `Tooltip` | help info |
| `Sheet` | mobile menu، side panel |
| `Tabs` | چند view در یه صفحه |
| `Toast` (Sonner) | success/error notification — `toast.success("ذخیره شد")` |

## 🎨 Color palette به یاد سپاری

استفاده از رنگ‌های semantic shadcn:
- `primary` — main action، CTA، highlights
- `secondary` — secondary action
- `muted` — background subtle، secondary text
- `destructive` — delete، error، warning
- `accent` — hover state subtle

ترکیب‌های قوی:
- `bg-gradient-to-r from-primary to-primary/60`
- `bg-gradient-to-br from-primary/20 via-background to-secondary/20`
- `text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary`

## 🚫 ممنوعات

- ❌ `<h1>عنوان</h1>` بدون className
- ❌ `<button>کلیک</button>` به جای shadcn `<Button>`
- ❌ `style={{color: 'red'}}` به جای Tailwind utility
- ❌ `<input type="text" />` خام به جای shadcn `<Input>`
- ❌ `bg-white` (instead of `bg-background`)
- ❌ صفحه با background سفید/خشک بدون gradient یا decoration
- ❌ فرم بدون validation feedback (`<FormMessage>`)
- ❌ button بدون loading state وقتی API call می‌کنه
- ❌ navigation/back link فراموش شدن — هر صفحه‌ی غیر از home باید "بازگشت" یا navbar داشته باشه

## ✅ Checklist قبل از تمام شدن یه صفحه

- [ ] Header یا hero سکشن دارد
- [ ] Background یه چیزی بیشتر از `bg-white` است
- [ ] Mobile responsive (با `sm:` و `lg:` breakpoints)
- [ ] Loading state با Skeleton طراحی شده
- [ ] Error state با Alert
- [ ] Empty state با icon + CTA
- [ ] Dark mode کار می‌کنه (از semantic colors استفاده کرده)
- [ ] حداقل یه gradient/decoration یا shadow استفاده شده
- [ ] فرم‌ها با React Hook Form + Zod validation
- [ ] دکمه‌های API call، loading state دارن
- [ ] navigation بین صفحات (link به home/back)
- [ ] استفاده از `Toaster` (sonner) برای success/error messages
