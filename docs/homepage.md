# Головна сторінка

Зведено з таблиці поведінки секцій, макетів Figma та рішень від 29–30.12.2026. Якщо цей опис суперечить [плану сайту](plan.md), діє опис.

Макети є для мобільної та десктопної ширини. На 768 і 1024 поведінка десктопна, як зазначено в таблиці. Тексти в лапках ідуть на сайт без змін.

Макет: [Figma](https://www.figma.com/design/nUSw73xNPU4ehxW3r7QtzB/Untitled)

## Спільні правила

- Розміри тексту, відступи та інші розміри беруться з дизайн-системи. Якщо в макеті інше значення, береться найближче з наявних.
- Перемикача мов (глобуса) поки немає.
- Іконки беруться з макета десктопного блоку контактів і окремих токенів не мають. Виняток: іконки мобільного меню. Іконка Behance додається в тому ж стилі, що й решта.
- Скрепки беруться з макета.

## 0. Навігація, `nav`

Зміст: «Mariia Basenko», «Projects», «My services», «About me», «Contacts». Назви прокручують до блоків.

- **375:** іконка з трьох рисок справа вгорі першого екрана, без смуги та імені. Вона не закріплена: після прокрутки вниз її не видно. Меню відкривається поверх сторінки бічною панеллю: імʼя, чотири назви, іконки Instagram, Telegram, LinkedIn, Behance ([макет](https://www.figma.com/design/nUSw73xNPU4ehxW3r7QtzB/Untitled?node-id=196-921)).
- **768:** біла смуга, постійно зверху: зліва імʼя, справа назви блоків.
- **1024:** як на 768.
- **1440:** як на 768 ([макет](https://www.figma.com/design/nUSw73xNPU4ehxW3r7QtzB/Untitled?node-id=195-852)).

## 1. Перший екран, `cover`

Ціль: заохотити клієнта погортати сайт далі, втримати його.

Зміст: «Portfolio», фото з підписом «Mariia Basenko», «UI/UX Designer», «About me», «My CV», «View my work», «Contact me», «Designing websites and interfaces for education projects, so learning feels clear and easy from the very first click».

- **375:** заголовок, під ним зліва фото, справа «UI/UX Designer» і дві кнопки, нижче по центру «View my work», під нею нотатка з позиціонуванням. «Contact me» немає.
- **768:** розгорнутий блокнот. На лівій сторінці заголовок, фото, «About me» та «My CV», «UI/UX Designer» та ілюстрація. На правій нотатка на кліпсі, «View my work» і «Contact me».
- **1024:** як на 768.
- **1440:** як на 768.

## 2. Мої роботи, `works`

Ціль: показати роботи замовнику.

Зміст: заголовок «Projects», дві картки, кнопка «See more».

| Обкладинка | Категорія | Назва |
| --- | --- | --- |
| A Kids Place Childcare | «Redesign» | «Landing page for kindergarten» |
| The Digital Diary for Modern Education | «Mobile app» | «UI/UX Design for Educational Platform» |

Клікабельна вся картка.

- **375:** світлий фон, картки одна під одною на всю ширину, без напису «View project». Під ними «See more» ([макет](https://www.figma.com/design/nUSw73xNPU4ehxW3r7QtzB/Untitled?node-id=187-405)).
- **768:** заголовок на темній смузі, нижче на клітинці дві картки поруч із «View project», під ними по центру «See more».
- **1024:** як на 768.
- **1440:** як на 768 ([макет](https://www.figma.com/design/nUSw73xNPU4ehxW3r7QtzB/Untitled?node-id=127-3)).

## 3. Мої послуги, `services`

Ціль: ознайомити замовника з послугами.

Зміст: заголовок «My services» і чотири картки зі скрепками. Картки нікуди не ведуть.

| Назва | Опис |
| --- | --- |
| «Landing Pages» | «A landing page for your course, built from competitor research to your finished, responsive site.» |
| «Platform Design» | «Interfaces for education platforms and catalog sites, usable by both clients and staff, with a complete UI-kit and full adaptive design.» |
| «Onboarding» | «An onboarding flow that helps your new users reach their first action faster.» |
| «Promo Graphics» | «Posters and visuals for your courses and educational projects.» |

Картки мають новий токен кольору: білий на мобільному, світло-сірий на десктопі.

- **375:** світлий фон, картки одна під одною, скрепка зліва ([макет](https://www.figma.com/design/nUSw73xNPU4ehxW3r7QtzB/Untitled?node-id=187-512)).
- **768:** темний фон, сітка 2×2, скрепки вгорі: у лівих карток зліва, у правих справа.
- **1024:** як на 768.
- **1440:** як на 768 ([макет](https://www.figma.com/design/nUSw73xNPU4ehxW3r7QtzB/Untitled?node-id=164-95)).

## 4. Про мене, `about`

Ціль: познайомити з досвідом, навчанням і людиною.

Зміст: фото, тексти про навчання, досвід і про себе, кнопка «Submit a request». Блокнот той самий, що на першому екрані, зсунутий так, що видно лише частину. **Тексти ще не готові.**

- **375:** світлий фон. Зліва на блокноті фото в полароїді та під ним короткий текст, справа два блоки тексту один під одним, нижче кнопка.
- **768:** темний фон. Зліва блокнот із фото та текстом зі списком, справа заголовок, основний текст і кнопка.
- **1024:** як на 768.
- **1440:** як на 768 ([макет](https://www.figma.com/design/nUSw73xNPU4ehxW3r7QtzB/Untitled?node-id=164-97)).

## 5. Контакт, `contact`

Ціль: дати контакти, коротко пояснити, як я працюю, і отримати заявку.

Зміст: заголовок «Contacts», «Stay in touch — always glad to collaborate», email, телефон, місто, кнопка «Submit a request», Instagram, Telegram, LinkedIn, Behance. **Контакти та адреси ще не надані.**

- **375:** фон у клітинку. Біла картка по центру з трьома контактами, під нею кнопка, внизу чотири іконки в ряд ([макет](https://www.figma.com/design/nUSw73xNPU4ehxW3r7QtzB/Untitled?node-id=187-660)).
- **768:** заголовок на темній смузі, нижче на клітинці зліва біла картка з контактами, ілюстрацією та кнопкою, справа «Social Media» з іконками та посиланнями.
- **1024:** як на 768.
- **1440:** як на 768 ([макет](https://www.figma.com/design/nUSw73xNPU4ehxW3r7QtzB/Untitled?node-id=164-98)).

«Submit a request» (тут і в «Про мене») відкриває форму на сайті.

## 6. Футер, `footer`

Зміст: «© 2026 Mariia Basenko · UI/UX Designer», чотири іконки соцмереж. Рік оновлюється під час публікації. Текст кольору `text-muted`.

- **375:** іконки по центру, під ними «© 2026 Mariia Basenko» без ролі ([макет](https://www.figma.com/design/nUSw73xNPU4ehxW3r7QtzB/Untitled?node-id=193-838)).
- **768:** текст зліва, іконки справа.
- **1024:** як на 768.
- **1440:** як на 768 ([макет](https://www.figma.com/design/nUSw73xNPU4ehxW3r7QtzB/Untitled?node-id=193-834)).

## Компоненти

| Секція | Є в системі | Треба додати |
| --- | --- | --- |
| Навігація | `Navigation`, `Button` | імʼя, іконка меню, бічна панель, закріплення від 768 |
| Перший екран | `Button`, `Hero` | іконка меню на 375 |
| Роботи | `WorkCard`, `Button` | заголовок секції; напис «View project» лише від 768 |
| Послуги | немає | картка послуги, токен її кольору, скрепка |
| Про мене | `Button` | зсунутий блокнот, блоки тексту |
| Контакт | `Button`, `paper-grid` | картка контактів, іконки, ілюстрація, форма |
| Футер | немає | футер, іконки |

## Відкриті питання

- **Форма:** поля не затверджені (пропозиція: вікно поверх сторінки, «Name», «Email», «Message», кнопка «Send»). Потрібні багаторядкове поле, стани «надіслано» й «помилка» та спосіб отримання заявок.
- **Тексти «Про мене»** англійською. У макеті поки набір літер і заголовки «про мене», «навчання».
- **Контакти:** email, телефон, місто, адреси соцмереж.
- **Посилання без цілі:** сторінки кейсів, «See more», файл для «My CV».
