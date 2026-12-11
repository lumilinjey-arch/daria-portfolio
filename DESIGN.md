# Design — Дарья Масленникова
Источник предпочтений: C:/Users/dikiy/.codex/skills/design-taste/SKILL.md.
Одобренное направление: Typography Hero, графитовые градиенты, матовое стекло, молочная типографика, светлая редакционная галерея. Палитра Blackstone + Whiteout адаптирована под портфолио. Холодный серебристый акцент вместо салатового.
Один главный визуальный акцент на экран. Крупные заголовки, асимметричные композиции, компактная навигация. Стекло — поддерживающий материал, не контейнер для каждого блока.
Контент: только предоставленные факты; работы остаются явными заглушками. Портрет вырезан из исходного слайда, тексты и статистика сверстаны отдельно.
Мобильная версия: последовательный порядок чтения, переносы заголовков, удобные кнопки. Reduced motion обязателен. Будущие кейсы получают градиенты по цветам работ.

## Восстановленный авторский слайд
Сохранять композицию: силуэт Дарьи слева, узкое жирное имя сверху, молочное размытое пятно с компетенциями, нарисованная стрелка, крупные 2 / 6 / 50+ с тонкой овальной обводкой. Текст — HTML, декор — CSS/SVG. Не заменять слайд произвольным блоком с портретом.

## Исходные прозрачные слои (актуальное правило)
Использовать четыре предоставленных PNG без изменения пикселей, фильтров, ретуши и перерисовки. Композиция на фоне секции без отдельной подложки. На широком экране слои совмещены по исходному холсту; на телефоне переставляются CSS-контейнерами. Это заменяет предыдущую ручную вырезку и восстановление надписей.

## Refinement pass
Первый экран: крупное имя, спокойная серебристая звезда, дымчатая панель с тонкой гранью. Навигация с компактными стеклянными акцентами. Галерея — один широкий и два компактных пронумерованных плейсхолдера, без фиктивных работ. Категории меняются с коротким затуханием и сдвигом; reduced motion отключает движение. Кейс: обложка, задача, роль, визуальное решение, результат. Композиция исходников «Обо мне» остаётся без изменений, в согласованном уменьшенном размере и со смещением влево.

## Typography and client emphasis
Golos Text 400–800 for page typography; supplied raster typography remains unchanged. Client section is a dedicated editorial block with names as text, numbered and separated by fine rules; no invented logos or client outcomes. Active navigation has a fine underline. Contact prompt remains non-interactive until a real destination is supplied.

## Portfolio handoff
Cases: approximately three image-led slides per project, short description plus photographs, per Daria clarification. Image viewer consumes real links marked data-gallery and data-caption, supports arrows/Escape. No demo work is shown. Process text is provisional pending Daria confirmation. Contacts unchanged.
