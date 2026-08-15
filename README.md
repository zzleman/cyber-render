# Cyber Render — sayt (yenidən yazılmış versiya)

[cyber-render.com](https://cyber-render.com) saytının Next.js 16 + TypeScript + Tailwind CSS v4 üzərində sıfırdan yazılmış, tam yenidən dizayn edilmiş versiyası.

## Texnologiya

| Sahə | Seçim |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| Dil | TypeScript (strict) |
| Stil | Tailwind CSS v4 (`@theme` tokenləri) |
| Çoxdillilik | `next-intl` — AZ (default), EN, RU |
| Tema | `next-themes` — dark / light toggle |
| Animasiya | `motion` (Framer Motion) |
| Formlar | `react-hook-form` + `zod` |
| Content | MDX (`next-mdx-remote` + `gray-matter`) — case studies üçün |

## Başlanğıc

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # produksiya build
npm run lint
```

## Struktur

```
content/case-studies/<locale>/*.mdx   Case study məzmunu (MDX + frontmatter)
messages/{az,en,ru}.json              Bütün mətnlər
public/brand/                         Loqo, ikonlar, qiymət posteri
src/app/[locale]/                     Səhifələr (locale prefiksli routing)
src/components/sections/              Landing bölmələri
src/components/ui/                    UI primitivləri
src/data/                             Dil-neytral data (tariflər, proqramlar, xidmətlər)
src/i18n/                             next-intl konfiqurasiyası
src/lib/                              Yardımçı funksiyalar, MDX loader, metadata
```

## Səhifələr

| Route | Təsvir |
| --- | --- |
| `/` | Landing — 15 bölmə (hero, xidmətlər, hardware, sistem seçici, tariflər, kalkulyator, proqramlar, FAQ, əlaqə və s.) |
| `/services` | Xidmətlər + digər xidmətlər |
| `/pricing` | Tariflər + sistem seçici + kalkulyator |
| `/software` | Dəstəklənən proqram təminatı |
| `/case-studies` , `/case-studies/[slug]` | Case study-lər (MDX) |
| `/faq` | Kateqoriyalı FAQ + axtarış |
| `/contact` | Əlaqə + layihə sorğusu formu |
| `/sign-in`, `/sign-up`, `/dashboard` | Demo autentifikasiya və render paneli |

Dil prefiksləri: AZ default (prefiksiz), EN `/en/...`, RU `/ru/...`.

## Məzmunun redaktəsi

**Mətnlər** — `messages/az.json`, `en.json`, `ru.json`. Struktur hər üç faylda eynidir.

**Tariflər** — `src/data/plans.ts`. Qiymət, CPU, nüvə sayı və RAM rəsmi qiymət posterindən (`public/brand/pricing-poster.png`) götürülüb. Tarifin izahı və "kimə uyğundur" siyahısı `messages/*.json` → `pricing.items` altındadır.

**Proqram təminatı** — `src/data/software.ts`. Yalnız render maşınlarında real quraşdırılmış proqramlar. Kateqoriya adları `messages/*.json` → `software.categories`.

**Case study əlavə etmək** — `content/case-studies/az/` qovluğunda yeni `.mdx` faylı yaradın. Format üçün `_template.mdx` faylına baxın (`_` ilə başlayan fayllar dərc olunmur). Tərcümə olunmayan case-lər avtomatik olaraq AZ versiyasından götürülür.

## Məzmun mənbələri

Saytdakı hər bölmənin mətni üç mənbədən birinə dayanır: **brif** (`Cyber_Render_Sayt_Brief.docx`), **mövcud sayt** (cyber-render.com) və **rəsmi aktivlər** (qiymət posteri, render PC masaüstü skrinşotları).

| Bölmə | Mənbə |
| --- | --- |
| Hero başlıq / alt mətn / slogan | Brif, hərfi |
| Cyber Render nədir? + Məqsədimiz | Brif + mövcud sayt, hərfi/yaxın |
| Xidmətlər 01–06 | Brif |
| Tariflər (ad, maşın, CPU, nüvə, RAM, qiymət, "YENİ") | Qiymət posteri, hərfi |
| Proqram təminatı | Brif + render PC masaüstü skrinşotları |
| Necə işləyir? (3 addım) | Brif |
| Niyə Cyber Render? (5 bənd) | Brif |
| Müştəri rəyləri başlığı | Brif, hərfi |
| FAQ kateqoriyaları və sual mövzuları | Brif |
| Pulsuz test render, Əlaqə başlıqları | Brif, hərfi |
| Telefon, ünvan, sosial şəbəkələr | Brif |
| E-poçt (`support@cyberrender.com`) | Mövcud sayt |
| Rəng palitrası, ikonlar, loqo | Brif + aktiv faylları |

## Təsdiq gözləyən məlumatlar

Brifə uyğun olaraq uydurma rəqəm və ya rəy istifadə edilməyib. Aşağıdakı bölmələr struktur olaraq hazırdır, lakin təsdiq və ya real data gözləyir:

**Real data gözləyən bölmələr**

- **Before / After** — real benchmark nəticəsi (eyni səhnə, iki sistem, ölçülmüş vaxt).
- **Müştəri rəyləri** — foto, ad-soyad, peşə/şirkət, layihə növü, rəy mətni.
- **Case Studies** — ən azı 2–3 real layihə (`_template.mdx` formatında).
- **Sosial linklər** — `src/data/site.ts` faylında Behance və Facebook profillərinin dəqiq URL-ləri.

**Brifdə olmayan, komanda tərəfindən təsdiqlənməli mətn və rəqəmlər**

- **FAQ cavabları** (`messages/*.json` → `faq.items`) — brif yalnız sual mövzularını verir, cavabların Cyber Render komandası tərəfindən yazılacağını qeyd edir. Hazırkı cavablar brif + mövcud sayt əsasında yazılıb və **təsdiqlənməyib**. Xüsusilə fayl göndərmə üsulu, fayl limiti, saxlama müddəti və minimum render müddəti barədə cavablar yoxlanmalıdır.
- **Sistem seçici matrisi** (`src/data/selector.ts`) — "iş növü + ağırlıq → tarif" uyğunluğu brifdə yoxdur, təklif kimi qurulub.
- **Kalkulyator əmsalları** (`plans.ts` → `speedIndex`, `power`) — thread sayından çıxarılıb, ölçülmüş benchmark deyil. Kalkulyatorda bu barədə xəbərdarlıq mətni var.
- **Hardware kartlarındakı disk və şəbəkə sətirləri** (`messages/*.json` → `hardware.values`) — poster yalnız CPU/nüvə/RAM verir; "NVMe SSD" və "lokal yüksək sürətli şəbəkə" dəqiqləşdirilməlidir.
- **Hero statistikası** — tarif cədvəlindən hesablanıb (40 maşın, 160+ thread, 128 GB, 3 AZN); şirkət səviyyəsində iddia kimi təsdiqlənməlidir.
- **Cavab müddəti** ("24 saat ərzində") — mövcud saytdan götürülüb, yenidən təsdiqlənməlidir.

**Mövcud saytda olan, yeni saytda hələ əks olunmayan iş axını**

Cari platformada istifadəçi qeydiyyatdan keçir, admin sorğunu təsdiqləyir və istifadəçi RDP ilə kompüterə qoşulur; kompüterlər VIP (5 AZN/saat) və Standard (3 AZN/saat) kimi bölünür. Yeni qiymət posteri isə 6 adlı tarif verir. Bu iki modelin necə uzlaşacağı — xüsusilə FAQ və panel mətnlərində — komanda ilə dəqiqləşdirilməlidir.

## Bilinən məhdudiyyətlər (demo)

- **Formlar** backend-ə göndərmir; doldurulmuş məlumatı hazır mesaj kimi WhatsApp-a ötürür (`src/components/forms/project-form.tsx`).
- **Autentifikasiya** demo rejimdədir — istifadəçi adı `localStorage`-da saxlanılır, panel isə `src/data/demo-jobs.ts` faylındakı nümunə data ilə işləyir.
- **Kalkulyator** thread sayına əsaslanan təxmini hesablamadır; dəqiq rəqəm üçün pulsuz test render təklif olunur.

## Brend

Rənglər asset fayllarından birbaşa çıxarılıb:

| Rəng | HEX | İstifadə |
| --- | --- | --- |
| Mint | `#DEFFD4` | Accent, badge, dark temada vurğu |
| Antrasit | `#2A2A2A` | Loqo, düymə fonu, mətn |
| Krem | `#F9F5F2` | Light temada sayt fonu |
| Narıncı | `#F86807` | Dekorativ vurğu, "populyar" nişanı |

Şriftlər: **IBM Plex Serif** (hero və qiymət), **IBM Plex Sans** (mətn), **IBM Plex Mono** (texniki data) — hər üçü latın, latın-genişləndirilmiş və kiril alt dəstlərini dəstəkləyir.
