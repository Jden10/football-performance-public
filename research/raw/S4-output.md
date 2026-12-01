# S4. Федерационные, клинические и клубные источники

Дата работы: 29.11.2026.

## Метод

**Часть A.**

- Поиск: Europe PMC REST (`resultType=core`), запросы по полям `TITLE`/`AUTH`/`ABSTRACT`:
  `TITLE:"FIFA 11+"`, `TITLE:"UEFA Elite Club Injury Study"`, `TITLE:"Copenhagen adduction"`,
  `AUTH:"Harøy J"`, `TITLE:"Panther"`, `TITLE:"Delaware-Oslo"`, `AUTH:"van Melick N"`,
  `TITLE:"Aspetar"`, `TITLE:"Doha agreement"`, `TITLE:hamstring AND TITLE:"clinical practice guideline"`,
  `TITLE:"position statement"/"position stand"`, `TITLE:"UKSCA"`, `TITLE:sprint AND TITLE:"position statement"`.
- Цитаты — точные фрагменты абстрактов. Нормализация только типографская: удалены HTML-теги
  (`<h4>`, `<i>`, `<sup>`), восстановлены символы `≥`, `≤`, `±`, `·`, `−`, которые в выводе
  искажены кодировкой. Слова, числа и знаки препинания не менялись.
- DOI проверены скриптом `research/verify_sources.py` (Crossref, резерв OpenAlex): 12 из 12 — `ok`,
  плюс 4 справочных DOI из резюме — тоже `ok`. Результат дописан в `research/doi_checks.csv`
  (накопительный режим, всего в базе 61 DOI).
- В таблицу не включены проверенные, но не вошедшие работы (перечислены в резюме).

**Предупреждение по базе.** Систематический обзор с метаанализом эффектов Copenhagen adduction
(Quintana-Cepedal M и др., *Scand J Med Sci Sports* 2025;35(8):e70119, DOI 10.1111/sms.70119)
**отозван** в 2026 г. (DOI отзыва 10.1111/sms.70287, PMID 41975640): «the meta-analysis misrepresents
the reported outcomes of two out of the three cited studies, and contains fundamental methodological
flaws that invalidate the article's conclusions». Поэтому по Copenhagen adduction ниже используются
только первичные исследования; сводного метаанализа по этому упражнению в проверенном виде нет.

**Часть B.**

- `websearch` в этой сессии не возвращал результатов, поэтому страницы искались через
  HTML-выдачу DuckDuckGo и прямые запросы к сайтам, затем каждая страница открывалась и читалась.
- Доступны и прочитаны: catapult.com / one.catapultsports.com, kitmanlabs.com, teamexos.com,
  fifatrainingcentre.com, learn.englandfootball.com.
- Недоступны (проверено обращением 29.11.2026): barcainnovationhub.fcbarcelona.com (Cloudflare 403,
  снимка в Wayback нет), uefa.com (таймаут), nsca.com (Cloudflare), mancity.com (403),
  rbleipzig.com и ajax.nl (контент отдаётся только JS, текста статей получить не удалось),
  exos.com (ошибка TLS; использован доступный teamexos.com). По этим адресам записи в часть B
  не вносились, кроме Barça Innovation Hub — там зафиксирован только заголовок (см. таблицу).

## A. Проверяемое

| claim | authors/year | quote | design | population | n | what | effect | limitations | transfer | confidence | doi/pmid |
|---|---|---|---|---|---|---|---|---|---|---|---|
| FIFA 11+ снижает общую частоту травм в футболе примерно на 39%; для старой программы «FIFA 11» эффекта не показано | Thorborg K, Krommes KK, Esteve E, Clausen MB, Bartels EM, Rathleff MS / 2017 | "Secondary analyses revealed that when pooling the 4 studies applying the FIFA 11+ prevention programme, a reduction in the overall injury risk ratio (incidence rate ratio (IRR) 0.61; 95% CI 0.48 to 0.77, p<0.001) was present in favour of the FIFA 11+ prevention programme." … "This effect was induced by the FIFA 11+ prevention programme which has a substantial injury-preventing effect by reducing football injuries by 39%, whereas a preventive effect of the FIFA 11 prevention programme could not be documented." | систематический обзор + метаанализ кластерных RCT | рекреационный и субэлитный футбол, мужчины и женщины | 6 кластерных RCT (4 по FIFA 11+) | общая частота травм (IRR) | IRR 0,61 (95% ДИ 0,48–0,77) для FIFA 11+; IRR 0,99 для FIFA 11 | не элитные взрослые; нет разбивки по тяжести и локализации в абстракте | B | moderate | 10.1136/bjsports-2016-097066 / PMID 28087568 |
| FIFA 11+ как разминка даёт малые–умеренные приросты динамического баланса, скорости смены направления и высоты прыжка; результат по линейному спринту в абстракте не приведён | Kambitta Valappil IN, Govindasamy K, Vasanthi G, Elayaraja M, Clark CCT, Parpa K, Katanic B, Uysal HŞ, Zouhal H, Granacher U / 2026 | "Findings demonstrated small-to-moderate improvements in favour of FIFA 11+ compared with conventional warm-ups on dynamic balance (small standardized mean differences [SMDs] = 0.37, p < 0.001, heterogeneity [I2] = 7), CoD speed (moderate SMDs = - 0.65, p = 0.005, I2 = 84), and vertical jump height (small SMDs = 0.56, p < 0.001, I2 = 71)." | систематический обзор + метаанализ (17 интервенционных исследований) | футболисты 9–29 лет, Tier 2–4 | 17 исследований, 611 игроков | баланс, скорость смены направления, прыжок, спринт (заявлен как исход) | SMD 0,37 / −0,65 / 0,56; высокая гетерогенность по CoD (I² = 84) | нет данных по элитным взрослым отдельно; эффект по спринту в абстракте не отражён; часть работ без сокрытия распределения | B | moderate | 10.1007/s40279-025-02346-8 / PMID 41291351 |
| 9 недель FIFA 11+ по 3 раза в неделю улучшают нейромышечный контроль, но не дают существенного эффекта на прыжок, спринт и ловкость | Impellizzeri FM, Bizzini M, Dvorak J, Pellegrini B, Schena F, Junge A / 2013 | "After controlling for covariates, significant between-group differences after the intervention (in favour of the "FIFA 11+" players) were found for time-to-stabilisation (-2.8%, 90% confidence interval [CI] -4.4 to -1.2%) and core-stability (-8.9%, -14.6 to -3.1%)." … "No substantial and/or significant differences were found for the other outcomes." | RCT, 2 группы | мужчины-любители, футбол | 81 (42 / 39) | time-to-stabilisation, сила сгибателей/разгибателей, SEBT, core-stability, прыжок, спринт, ловкость | улучшение нейромышечного контроля; по прыжку, спринту и ловкости — без существенных различий | любители, 9 недель, вторичные исходы не детализированы в абстракте | B | moderate | 10.1080/02640414.2013.802926 / PMID 23855764 |
| В мужском профессиональном футболе хамстринги составляют 19% всех травм, их доля выросла с 12% до 24%, а доля дней отсутствия — с 10% до 20% | Ekstrand J, Bengtsson H, Waldén M, Davison M, Khan KM, Hägglund M / 2023 | "2636 hamstring injuries represented 19% of all reported injuries, with the proportion of all injuries increasing from 12% during the first season to 24% in the most recent season. During that same period, the percentage of all injury absence days caused by hamstring injuries increased from 10% to 20%." | проспективное когортное наблюдение (21 сезон) | мужчины, профессиональный футбол, 54 команды из 20 стран | 3909 игроков, 2636 травм хамстрингов | доля травм, доля дней отсутствия, тренды | доля 12% → 24%; дни отсутствия 10% → 20% | описательная эпидемиология, нет причинных выводов; абстракт не содержит цифр по механизмам и рецидивам | A | moderate | 10.1136/bjsports-2021-105407 / PMID 36588400 |
| Повторные травмы составляют 18,8% всех травм; их доля обратно связана с уровнем: 16,6% в европейском топ-уровне, 25,0% в шведской элите, 35,1% у любителей | Hägglund M, Waldén M, Ekstrand J / 2016 | "13 050 injuries were included, 2449 (18.8%) being recurrent injuries, with 1944 early (14.9%) and 505 delayed recurrences (3.9%)." … "Recurrence proportions differed between playing levels, with 35.1% in the amateur cohort, 25.0% in the Swedish elite cohort and 16.6% in the European cohort (χ(2) overall effect, p<0.001)." | проспективное когортное наблюдение, сравнение уровней | мужской футбол: 43 европейских топ-команды, 19 команд шведской премьер-лиги, 10 любительских | 13 050 травм (240 + 82 + 10 команд-сезонов) | доля рецидивов, ранние/поздние рецидивы | 18,8% рецидивов; 16,6% на топ-уровне | рецидив определён как та же травма в течение года; нет данных по конкретным локализациям в абстракте | A | moderate | 10.1136/bjsports-2015-095951 / PMID 27015858 |
| Среди тяжёлых травм хамстрингов у мужчин бег — самый частый ситуационный паттерн (41%), «перерастяжение» — 48% | Della Villa F, Buckthorpe M, Pellegrini A, Ranzini A, Esposito F, Crescenzo C, Nanni G, Zago M / 2024 | "Four situational patterns were identified: running was the most common for both sexes, representing 59% of female injuries and 41% of male injuries. Over-stretching injuries were split across open and CKC scenarios but collectively explained nearly half (48%) of male injuries but only one in five (21%) female injuries." | видеоанализ, 3 оценщика (уровень доказательности IV) | профессиональные мужчины (Serie A) и женщины | 129 тяжёлых травм (>28 дней); видео доступно для 61 мужской (94%) и 29 женских (45%) | ситуационные паттерны, контакт/без контакта, тайминг | бег 41% у мужчин; перерастяжение 48%; без контакта 87% у мужчин | только тяжёлые травмы; видео не по всем случаям; уровень IV | A | low | 10.1002/ksa.12313 / PMID 38881374 |
| Программа на основе Copenhagen adduction (3 раза в неделю в межсезонье 6–8 недель, затем 1 раз в неделю в сезоне) снижает распространённость проблем паха: 13,5% против 21,3%, OR 0,59 | Harøy J, Clarsen B, Wiger EG, Øyen MG, Serner A, Thorborg K, Hölmich P, Andersen TE, Bahr R / 2019 | "The intervention group performed an Adductor Strengthening Programme using one exercise, with three progression levels, three times per week during the preseason (6-8 weeks), and once per week during the competitive season (28 weeks)." … "The average prevalence of groin problems during the season was 13.5% (95% CI 12.3% to 14.7%) in the intervention group and 21.3% (95% CI 20.0% to 22.6%) in the control group. The risk of reporting groin problems was 41% lower in the intervention group (OR 0.59, 95% CI 0.40 to 0.86, p=0.008)." | кластерный RCT (35 команд) | мужчины, полупрофессиональный футбол, Норвегия | 35 команд (652 игрока: 339 / 313) | распространённость проблем паха по OSTRC-опроснику | 13,5% vs 21,3%; OR 0,59 | полупрофессионалы; исход — самоотчёт, не время потери; нет данных о силе в этой публикации | B | moderate | 10.1136/bjsports-2017-098937 / PMID 29891614 |
| После реконструкции ПКС возвращение в спорт должно строиться по критериям (возврат к участию → возврат в спорт → возврат к результату), а не по срокам | Meredith SJ, Rauer T, Chmielewski TL, Fink C, Diermeier T, Rothrauff BB, Svantesson E, Hamrin Senorski E, Hewett TE, Sherman SL, Lesniak BP / 2021 | "Key points include that RTS is characterised by achievement of the preinjury level of sport and involves a criteria-based progression from return to participation to RTS, and ultimately return to performance. Purely time-based RTS decision-making should be abandoned." … "Progression occurs along an RTS continuum with decision-making by a multidisciplinary group that incorporates objective physical examination data and validated and peer-reviewed RTS tests, which should involve functional assessment as well as psychological readiness." | консенсус (modified Delphi) международной мультидисциплинарной группы | спортсмены после травмы/реконструкции ПКС | — (экспертная группа) | определения и структура процесса возврата в спорт | критериальный подход; отказ от решений «по календарю»; учёт психологической готовности | консенсус без данных; конкретных порогов тестов в абстракте нет | A | low | 10.1136/jisakos-2020-000495 / PMID 34006577 |
| В руководстве Aspetar упражнения — основа реабилитации после ПКС, но доказательств «доза–ответ» и валидированных критериев прогрессии/выписки нет; уверенность в большинстве компонентов очень низкая | Kotsifaki R, Korakakis V, King E, Barbosa O, Maree D, Pantouveris M, Bjerregaard A, Luomajoki J, Wilhelmsen J, Whiteley R / 2023 | "Exercise interventions should be considered the mainstay of ACLR rehabilitation. However, there is little evidence on the dose-response relationship between volume and/or intensity of exercise and outcomes." … "Return to running and return to training/activity are key milestones for rehabilitation after ACLR. However, there is no evidence on which progression or discharge criteria should be used." … "While there is a very low level of certainty for most components of rehabilitation, most of the recommendations provided in this guideline were agreed to by expert clinicians." | клиническое руководство (AGREE II, GRADE) | пациенты после реконструкции ПКС | — | содержание реабилитации, критерии прогрессии | упражнения — основа; критерии прогрессии не имеют доказательной базы | часть рекомендаций — экспертное согласие, а не данные; абстракт без протоколов | A | low | 10.1136/bjsports-2022-106158 / PMID 36731908 |
| Возврат в спорт уровня I повышает риск повторной травмы в 4,32 раза; каждый месяц отсрочки до 9 месяцев снижает риск на 51%; прошедшие критерии (оценки >90) имели 5,6% рецидивов против 38,2% | Grindem H, Snyder-Mackler L, Moksnes H, Engebretsen L, Risberg MA / 2016 | "Patients who returned to level I sports had a 4.32 (p=0.048) times higher reinjury rate than those who did not. The reinjury rate was significantly reduced by 51% for each month RTS was delayed until 9 months after surgery, after which no further risk reduction was observed. 38.2% of those who failed RTS criteria suffered reinjuries versus 5.6% of those who passed (HR 0.16, p=0.075)." | проспективное когортное исследование, 2 года | пациенты после реконструкции ПКС, участвующие в «pivoting» видах спорта | 106 | повторная травма колена, сроки возврата, критерии (KOS-ADLS, GRS, сила квадрицепса, hop-тесты) | 4,32× при уровне I; −51% за месяц отсрочки до 9 мес.; 5,6% vs 38,2% | критерии — порог >90 по всем тестам; HR 0,16 с p=0,075 (не значимо); смешанные виды спорта | B | moderate | 10.1136/bjsports-2016-096031 / PMID 27162233 |
| Консенсус по хамстрингам (Дельфи, 17 клиницистов): критериальный подход, прогрессивная нагрузка, «безболезненный спринт» и объективная оценка силы как критерии возврата, но без фиксированных порогов | Gilliam B, Draovitch P, Malone T, Mangine B, Manske R, Page P, Silver-Granelli H, Tyler TF, Voight ML, Weiss LJ, Wilk KE / 2026 | "Experts supported standardized terminology, MRI and the use of diagnostic ultrasound for diagnosis when appropriate, individualized and criterion-based rehabilitation, progressive tissue loading and length restoration, early neuromuscular control, gradual running and agility progression, progression to pain-free sprinting, objective strength assessment, sport-specific workloads, and athlete readiness as key RTS criteria." … "The findings emphasize active rehabilitation guided by measurable progress rather than reliance on fixed thresholds." | консенсус (modified Delphi, CREDES), уровень доказательности 4 | спортсмены с травмой хамстрингов | 17 экспертов, 60 утверждений (54 в консенсусе) | критерии возврата в спорт | согласие 89,9% ± 12,1%; порогов нет | экспертное мнение; нет данных о дозировках и валидности критериев | B | low | 10.26603/001c.172912 / PMID 42974573 |
| Позиция ACSM: сила растёт от нагрузок ≥80% 1RM, 2–3 подходов, при ≥2 сессиях в неделю; мощность — от 30–70% 1RM и малого-умеренного объёма | Currier BS, D'Souza AC, Singh MAF, Lowisz CV, Rawson ES, Schoenfeld BJ, Smith-Ryan AE, Steen JP, Thomas GA, Triplett NT, Washington TA, Werner TJ, Phillips SM / 2026 | "However, voluntary strength was enhanced by lifting heavier loads (≥80% one-repetition maximum), through a complete range of motion, for 2-3 sets, at the beginning of training sessions, and ≥2 sessions/wk." … "Power was enhanced by moderate loads (30%-70% one-repetition maximum), low-to-moderate volume (≤24 repetitions⋅sets), Olympic-style weightlifting, and power RT (fast concentric phase)." | overview of reviews (позиция ACSM) | здоровые взрослые ≥18 лет | 137 систематических обзоров, >30 000 участников | сила, гипертрофия, мощность, физическая функция | перечисленные параметры связаны с приростом силы/мощности; многие переменные (отказ, периодизация) не влияли устойчиво | не спортсмены; нет футбола и спринта как исхода | B | moderate | 10.1249/mss.0000000000003897 / PMID 41843416 |

## B. Практика

| источник | тип (клуб/федерация/компания/тренер) | что заявлено | URL | дата обращения | чем подтверждено | можно ли проверить | применимость |
|---|---|---|---|---|---|---|---|
| Barça Innovation Hub, статья «Pre-season in football: HIIT, strength and intensity» | клуб (медиа-платформа FC Barcelona) | В заголовке заявлены HIIT и силовая/интенсивная работа в межсезонье; слаг адреса (`pre-season-in-football-less-volume-more-intensity`) указывает на принцип «меньше объёма, больше интенсивности» | https://barcainnovationhub.fcbarcelona.com/blog/pre-season-in-football-less-volume-more-intensity/ | 29.11.2026 | только заголовок и адрес: тело страницы не загружается (Cloudflare, HTTP 403; снимка в Wayback нет) | нет — текст не прочитан, цифр и методики привести нельзя | низкая: содержания нет, только указание на тему |
| Catapult One, «Soccer pre-season made easy with Catapult One» | компания (производитель GPS-трекеров) | Заявлено, что «ярлыков» для возврата формы нет; предложены 3 упражнения (бег с мячом, челнок с ударом, зигзаг) и отслеживание метрик: пройденная дистанция, максимальная скорость, спринтерская дистанция, тепловая карта позиций; прогресс оценивается по самоощущению и времени выполнения | https://one.catapultsports.com/blog/pre-season-ready-catapult-one/ | 29.11.2026 | полный текст страницы прочитан | частично: упражнения и перечень метрик видны, но нет ни данных, ни ссылок на исследования; дата публикации не указана | низкая: реклама продукта, аудитория — любители; структура межсезонья не раскрыта |
| Kitman Labs, «Detecting Hidden Fatigue Through Changes in Athlete Response» (16.11.2026) | компания (платформа мониторинга) | Заявлено, что отчёт только о нагрузке (объём, интенсивность, high-speed exposure) не показывает «цену» работы; предлагается сопоставлять внешнюю нагрузку с откликом (стандартизованные тренды ЧСС, тренды CMJ, wellness) и сравнивать с индивидуальным базовым уровнем, а не со средним по команде; значимым считается устойчивое отклонение в течение нескольких дней | https://www.kitmanlabs.com/blog/detecting-hidden-fatigue-athlete-response/ | 29.11.2026 | полный текст статьи прочитан | нет: маркетинговый материал без данных, выборок и ссылок; логика описана, эффект не измерен | средняя как описание практики мониторинга (код C), не как доказательство |
| EXOS, раздел Sport & Military Performance | компания (центр подготовки) | Заявлено: «1.3K+ Exos athletes drafted into pro football since 1999», «50K+ coaches trained in Exos methodology»; методология описана как поиск того, «что именно ограничивает результат», и построение «Gameplan» | https://www.teamexos.com/sport | 29.11.2026 | текст страницы прочитан | нет: только рекламные счётчики, без источника и методики расчёта; футбольного межсезонья и спринта страница не касается | низкая |
| FIFA Training Centre, экспертная сессия Jack Nayler (06.08.2026) | федерация (FIFA) + практик | Заявлено, что футбол — «сложная система», где результат определяется системой целиком, а не отдельными компонентами; в решениях, включая восстановление после травмы, «всегда есть элемент догадки»; практикам нужно быть «лисами, а не ежами» | https://www.fifatrainingcentre.com/en/environment/expert-knowledge/jack-nayler-leading-complex-environments.php | 29.11.2026 | текст страницы прочитан; в биографии указано: «most recent role was Head of First-Team Sports Science at Everton», ранее Celtic, PSG, Chelsea, Real Madrid | нет: презентация без данных; конкретных протоколов межсезонья, спринта или мониторинга не содержит | низкая как методика; средняя как рамка принятия решений (код C) |
| The FA (England Football Learning), «How coaches can plan for the football season» | федерация (FA) | Заявлено: не нужно планировать весь сезон сразу — можно мыслить шестинедельными блоками (например, 2 недели «с мячом», 2 недели «без мяча», 2 недели переходов); планы не должны быть перегружены; сессии упрощать и корректировать по ходу | https://learn.englandfootball.com/articles-and-resources/coaching/resources/2024/How-coaches-can-plan-for-the-football-season | 29.11.2026 | текст статьи прочитан | нет: методическая рекомендация для массового футбола, без данных и ссылок | низкая для профессионала: уровень — Grassroots, блокировка по темам, а не по физическим качествам |
| The FA (England Football Learning), «Pre-season football training for young players» | федерация (FA) | Заявлено: межсезонная подготовка взрослых («круги», «догги») не подходит детям 5–12 лет; рекомендуются подвижные разминки, игра, малые составы, постепенное усложнение от больших групп к 4v4 после третьей недели | https://learn.englandfootball.com/articles-and-resources/coaching/resources/2022/Pre-season-football-training-for-young-players | 29.11.2026 | текст статьи прочитан | нет: методические рекомендации без данных | к 22-летнему профессионалу прямо не применимо (дети 5–12 лет); полезно только как пример того, что публичные материалы FA адресованы массовому и детскому футболу |

## Проверка

- `python research/verify_sources.py research/raw/_dois_S4.csv` → 16 из 16 DOI подтверждены Crossref
  (12 из таблицы A + 4 справочных), результаты дописаны в `research/doi_checks.csv`.
- Цитаты сверены с абстрактами Europe PMC по PMID; расхождений не найдено.
- PMID, DOI и числа в таблице A взяты из абстрактов, не из вторичных пересказов.

## Резюме

**Сколько записей.** Часть A — 12 записей, часть B — 7 записей.

**Что подтвердилось (A).**

1. FIFA 11+: эффект на травмы (снижение ~39%, IRR 0,61) подтверждён метаанализом, но в
   рекреационном/субэлитном футболе; эффект на физические качества — малый–умеренный
   (баланс, смена направления, прыжок), а в 9-недельном RCT прироста по прыжку, спринту и
   ловкости не было. То есть «FIFA 11+ = средство развития скорости» абстрактами не поддерживается.
2. UEFA ECIS: доля хамстрингов 19% за 21 сезон с ростом до 24% и до 20% дней отсутствия;
   рецидивы 18,8% в целом и 16,6% на европейском топ-уровне; бег — самый частый паттерн (41%),
   перерастяжение — 48% у мужчин.
3. Copenhagen adduction: протокол и дозировка зафиксированы (3×/нед в межсезонье 6–8 недель,
   1×/нед в сезоне), эффект — снижение распространённости проблем паха (13,5% vs 21,3%).
4. ПКС: Panther — критериальный подход и отказ от «календарных» решений; Aspetar — упражнения
   как основа, но доказательств «доза–ответ» и валидированных критериев прогрессии нет;
   Delaware-Oslo — 4,32× риск при уровне I, −51% за месяц отсрочки до 9 месяцев, 5,6% vs 38,2%
   рецидивов у прошедших/не прошедших критерии.
5. Хамстринги/пах: консенсус ICCUS — критериальный возврат и «безболезненный спринт», но без
   порогов; Doha agreement (проверен, в таблицу не вошёл) — только терминология, без дозировок.
6. Силовая работа: позиция ACSM 2026 — сила от ≥80% 1RM, 2–3 подхода, ≥2 сессий в неделю;
   мощность от 30–70% 1RM.

**Что не нашлось.**

- **«Amsterdam 2022» как консенсус по ПКС.** В Europe PMC такого документа нет (поиск по
  `ABSTRACT:"Amsterdam"` + `"anterior cruciate ligament"` + consensus/practice guideline — 0 совпадений).
  Амстердамский документ, который обычно имеют в виду, — van Melick N и др., практическое
  руководство 2016 г. (DOI 10.1136/bjsports-2015-095898, PMID 27539507), это не 2022 год.
- **«Delaware-Oslo» — не консенсус, а проспективная когорта** с алгоритмом лечения и правилами
  решений (Grindem 2016 и последующие работы). В таблице это отражено.
- **Aspetar по хамстрингам и паху.** У Aspetar есть руководство по реабилитации после ПКС
  (включено) и консенсусы по хрящу колена; отдельного руководства по хамстрингам/паху с
  дозировками эксцентрики не найдено.
- **Позиции NSCA/UKSCA по спринту.** Позиций NSCA/UKSCA именно по спринтерской работе не найдено
  (`TITLE:"UKSCA"` — 0; `TITLE:sprint AND TITLE:"position statement"` — 0). Найдены и проверены,
  но не включены: NSCA position statement по силовой подготовке спортсменок (10.1519/JSC.0000000000005493,
  часть II), ESSA position statement по профилактике ПКС (10.1007/s40279-026-02450-3, 10–30 мин,
  2–3 раза в неделю, снижение риска ~60% у подростков-спортсменок), UEFA consensus по ПКС в
  женском футболе (10.1080/24733938.2026.2726165) — все три про другие популяции.
- **Сводный метаанализ по Copenhagen adduction** существует, но отозван (см. «Метод»). Опираться
  на него нельзя.
- **Клубные методики (Ajax, RB Leipzig, Manchester City, Barça Innovation Hub, EXOS, Kitman Labs,
  Catapult) в проверяемом виде.** Публично доступны только маркетинговые и методические материалы
  без данных; у Barça Innovation Hub текст статьи не открылся, mancity.com отдаёт 403, а rbleipzig.com
  и ajax.nl отдают контент только через JS. Ни одной публикации с цифрами по структуре межсезонья, объёму
  спринта или мониторингу от клубов найти не удалось — поэтому в части B стоит «заявлено», а не
  «доказано», и ни одна клубная запись не может считаться источником данных.
- **UEFA и NSCA Coach** как источники части B недоступны для проверки в этой сессии
  (uefa.com — таймаут, nsca.com — Cloudflare 403), поэтому в таблицу не включены.
