# Ночной лес · Обратный след

Хоррор от лица нагрудной камеры: ночной лес, фонарь, четыре улики, седьмой пост и монстр.

## Сборка APK через GitHub Actions

1. Создай репозиторий на github.com/new.
2. Загрузи **содержимое папки `repo`** (не саму папку): `www/index.html`, `package.json`, `capacitor.config.json`, `.github/workflows/build-apk.yml`, `src/`, `README.md`.
3. Вкладка **Actions** → **Build APK** → **Run workflow**.
4. Через 4–8 минут скачай внизу запуска артефакт **app-debug-apk.zip**, распакуй — внутри `app-debug.apk`.

Если `.github` не загрузилась через веб (скрытая папка), создай файл вручную:
*Add file → Create new file*, имя `.github/workflows/build-apk.yml`, вставь содержимое из `repo/.github/workflows/build-apk.yml`.

## Структура

- `www/index.html` — готовая собранная игра, её и кладёт в APK Capacitor.
- `src/` — читаемые исходники для правок: `forest.js` (улики, карта, монстр, сюжет), `wagon.js` (модель машины), `night.css` и `f.css` (интерфейс и хоррор-стили).
- Сборка игры в один `www/index.html` делается скриптами, а не GitHub Actions; workflow только упаковывает готовый файл в APK.
