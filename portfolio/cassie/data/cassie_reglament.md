## 📟 Другие

### 🌐 Модуль принятия решений — DMM

#### 📥 Обработка и статус запросов

> [!info] DMM
> **Запрос обрабатывается**
> ```text
> cassieadvanced custom false 15 <size=0>.</size> <size=0>.</size> <size=0>.</size> <size=0>.</size> <split> <size=20><b>Ваш запрос <color=#D4AF37>поставлен в обработку.</color></b></size> <split> <size=20><b>Пожалуйста, ожидайте ответа системы.</b></size><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . your query has been put in process . please wait for system answer . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

> [!info] DMM
> **Запрос принят**
> ```text
> cassieadvanced custom false 14 <size=0>.</size> <size=0>.</size> <size=0>.</size> <size=0>.</size> <split> <size=20><b>Ваш запрос был <color=#2E7D32>принят и одобрен.</color></b></size> <split> <size=20><b>Пожалуйста, ожидайте.</b></size><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . your query was accepted and authorized . please wait . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

> [!info] DMM
> **Запрос не распознан**
> ```text
> cassieadvanced custom false 13 <size=0>.</size> <size=0>.</size> <size=0>.</size> <size=0>.</size> <split> <size=20><b>Ваш запрос <color=#800000>не был распознан.</color></b></size> <split> <size=20><b>Пожалуйста, <color=#D4AF37>повторите.</color></b></size><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . your query was not indentified . please repeat . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

> [!info] DMM
> **Запрос статуса (активировали тревогу без очевидной причины)**
> ```text
> cassieadvanced custom false 17 <size=0>.</size> <size=0>.</size> <size=0>.</size> <size=0>.</size> <split> <size=20><b>Зафиксирована активация <color=#D4AF37>тревоги.</color></b></size> <split> <size=20><b>Системы не обнаружили <color=#800000>угроз.</color></b></size> <split> <size=20><b>Доложите ваш <color=#D4AF37>статус.</color></b></size><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . alarm activation detected . systems detected no threat . report your status . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

> [!info] DMM
> **Отказ в окончании смены**
> ```text
> cassieadvanced custom false 17 <size=0>.</size> <size=0>.</size> <size=0>.</size> <size=0>.</size> <split> <size=20><b>В окончании смены <color=#800000>отказано.</color></b></size> <split> <size=20><b>Работа есть абсолютно всегда.</b></size> <split> <size=20><b><color=#D4AF37>Выполняйте её.</color></b></size><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_0.95 . end of work is denied . . there is always absolute work . . execute it . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

#### 👥 Управление персоналом

> [!note] DMM
> **Планируется перевод новых сотрудников**
> ```text
> cassieadvanced custom false 14 <size=0>.</size> <size=0>.</size> <size=0>.</size> <size=0>.</size> <split> <size=20><b>Планируется <color=#D4AF37>перевод персонала.</color></b></size> <split> <size=20><b>Подготовьтесь к прибытию <color=#2E7D32>новых сотрудников.</color></b></size><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . personnel move designated . get ready for arrival of new personnel . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

> [!note] DMM
> **Запрос на пополнение штата отклонён**
> ```text
> cassieadvanced custom false 24 <size=0>.</size> <size=0>.</size> <size=0>.</size> <size=0>.</size> <split> <size=20><b>Запрос на пополнение штата <color=#800000>отклонён.</color></b></size> <split> <size=20><b>В данный момент наблюдается дефицит квалифицированных кадров.</b></size> <split> <size=20><b><color=#D4AF37>Переводы в Зону-02 временно приостановлены.</color></b></size><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . personnel supply query rejected . $pitch_0.9 at this time low amount of personnel detected . personnel move to site 02 is paused for now . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

#### 🛡️ Запросы поддержки (Отказы)

> [!warning] DMM
> **Отказ в поддержке (Сил достаточно)**
> ```text
> cassieadvanced custom false 21 <size=0>.</size> <size=0>.</size> <size=0>.</size> <size=0>.</size> <split> <size=20><b>Запрос на поддержку <color=#800000>отклонён.</color></b></size> <split> <size=20><b>Имеющихся сил <color=#2E7D32>достаточно</color> для устранения угрозы.</b></size> <split> <size=20><b>Ликвидируйте её имеющимся составом.</b></size><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . support query rejected . current force is enough to neutralize the threat . $pitch_0.9 neutralize it with your current personnel . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

> [!warning] DMM
> **Отказ в поддержке (Нет наблюдателей)**
> ```text
> cassieadvanced custom false 21 <size=0>.</size> <size=0>.</size> <size=0>.</size> <size=0>.</size> <split> <size=20><b>В поддержке <color=#800000>отказано.</color></b></size> <split> <size=20><b>В данный момент свободные мобильные группы отсутствуют.</b></size> <split> <size=20><b>Ликвидируйте угрозы имеющимся составом.</b></size><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . support denied . $pitch_0.9 at this time no mobile group is available . neutralize the threat with current personnel . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

#### 🚨 Критические ситуации

> [!danger] DMM
> **Критический провал (Активация Мёртвой руки)**
> ```text
> cassieadvanced custom false 24 <size=0>.</size> <size=0>.</size> <size=0>.</size> <size=0>.</size> <split> <size=20><b>Лимит ресурсов исчерпан. Угроза не устранена. Вы <color=#800000>не справляетесь.</color> Объект признан <color=#800000>потерянным.</color></b></size> <split> <size=20><b>Запущен процесс активации протокола <color=#800000>«Мёртвая р̵у̶к̷а̑».</color></b></size><size=0> $pitch_0.2 .g4 .g4 .g4 .g4 $pitch_1 . no supply left . threat is not terminated . you have failed . $pitch_0.9 the facility is now lost . initializing activation process of dead hand protocol . $pitch_0.2 .g4 .g4 .g4 .g4
> ```

> [!danger] DMM
> **Протокол «Новая Земля»**
> ```text
> cassieadvanced custom false 67 <size=0>.</size> <size=0>.</size> <size=0>.</size> <size=0>.</size> <split> <size=20><b>Директивой Совета О5 в Зоне-02 введён в действие протокол <color=#D4AF37>«Новая Земля».</color></b></size> <split> <size=20><b>В связи с критическим нарушением условий содержания объект <color=#800000>признан утраченным.</color></b></size> <split> <size=20><b>Все шлюзы и гермоворота <color=#800000>заблокированы</color> в целях недопущения прорыва аномалий на поверхность.</b></size> <split> <size=20><b>Инициирована экстренная <color=#800000>детонация Альфа-боеголовки</color> для ликвидации подземной части комплекса.</b></size> <split> <size=20><b>Эвакуация персонала <color=#800000>не производится.</color> Ручная отмена процедуры <color=#800000>заблокирована.</color></b></size> <split> <size=20><b>Сохранение режима сдерживания — <color=#2E7D32>безусловный приоритет Фонда.</color></b></size><size=0> $pitch_0.2 .g4 .g4 .g4 .g4 $pitch_0.95 . by executive order of o5 command . new earth protocol is now activated at site 02 . because of critical containment breach . the facility is now lost . every airlock and blast gate is on lockdown to stop breach of any anomaly to the surface . $pitch_0.9 emergency alpha warhead detonation is initiated for destruction of the complex below ground . $pitch_0.95 personnel evacuation is denied . manual override of procedure is disabled . containment mode is the absolute priority of the foundation . $pitch_0.2 .g4 .g4 .g4 .g4
> ```

---

### 💾 Модуль публичного оповещения — PAS

#### 🕓 Распорядок Комплекса

> [!example] PAS
> **Завершение смены**
> ```text
> cassieadvanced custom false 23 <size=0>.</size> <size=0>.</size> <size=0>.</size> <size=0>.</size> <split> <size=20><b>Ночная смена объявлена <color=#800000>завершенной.</color></b></size> <split> <size=20><b>Комплекс переходит в <color=#D4AF37>режим ожидания</color> дневного персонала.</b></size> <split> <size=20><b><color=#D4AF37>Ночному составу немедленно покинуть объект.</color></b></size><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . previous personnel work is now completed . the complex is going into standby mode for day personnel . $pitch_1 previous personnel must leave the facility immediately . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

> [!example] PAS
> **Pizza**
> ```text
> cassieadvanced custom false 30 <size=0>.</size> <size=0>.</size> <size=0>.</size> <size=0>.</size> <split> <size=20><b>Внимание всем сотрудникам Комплекса.</b></size> <split> <size=20><b>Через <color=#D4AF37>5 минут</color> начнётся плановый <color=#D4AF37>обеденный перерыв.</color></b></size> <split> <size=20><b>Сегодня объявлен <color=#2E7D32>День Пиццы!</color></b></size> <split> <size=20><b>Желающим забрать порцию просьба пройти в <color=#D4AF37>столовую.</color></b></size><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . attention all complex personnel . in 5 minutes standard break will start . today is supply day . $pitch_0.9 personnel who want to take supply please proceed to main room . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

#### 🔬 Научная деятельность

> [!info] PAS
> **Обязательность экспериментов**
> ```text
> cassieadvanced custom false 22 <size=0>.</size> <size=0>.</size> <size=0>.</size> <size=0>.</size> <split> <size=20><b>Всем научным сотрудникам. Проведение экспериментов является <color=#D4AF37>обязательным.</color></b></size> <split> <size=20><b>Уклонение от должностных обязанностей повлечет за собой <color=#800000>дисциплинарные меры.</color></b></size><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . to all scientist personnel . to execute test is necessary . $pitch_0.9 evasion of your job will result in prosecution . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

> [!info] PAS
> **Крайний срок отчетов (20 минут)**
> ```text
> cassieadvanced custom false 31 <size=0>.</size> <size=0>.</size> <size=0>.</size> <size=0>.</size> <split> <size=20><b>Всему научному персоналу.</b></size> <split> <size=20><b>Установлен крайний срок для отчетов по двум экспериментам.</b></size> <split> <size=20><b>Предоставить в течение <color=#D4AF37>20 минут.</color></b></size> <split> <size=20><b>Невыполнение будет расценено как <color=#800000>уклонение от обязанностей.</color></b></size><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . to all scientist personnel . last date has been designated for 2 test report . send report in 20 minutes . $pitch_0.9 failure to report will be accepted as evasion of your job . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

#### 👮 Прибытие

> [!quote] PAS
> **Новый персонал**
> ```text
> cassieadvanced custom false 17 <size=0>.</size> <size=0>.</size> <size=0>.</size> <size=0>.</size> <split> <size=20><b>Зарегистрировано прибытие <color=#2E7D32>нового персонала</color> на <color=#D4AF37>Ворота Альфа.</color></b></size> <split> <size=20><b>Службе Безопасности обеспечить сопровождение.</b></size><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . arrival of new personnel detected at gate alpha . $pitch_1 security personnel escort them . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

> [!quote] PAS
> **Прибытие ОВБ**
> ```text
> cassieadvanced custom false 21 <size=0>.</size> <size=0>.</size> <size=0>.</size> <size=0>.</size> <split> <size=20><b>Зафиксировано прибытие Отдела Внутренней Безопасности.</b></size> <split> <size=20><b>Цель: <color=#800000>задержание ряда лиц.</color></b></size> <split> <size=20><b><color=#D4AF37>Персоналу Зоны оказать полное содействие.</color></b></size><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . internal security division arrival detected . $pitch_0.9 target . arrest of some people . $pitch_1 site personnel give full aid and cooperate with them . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```