## 📟 Стандартные

### 🌐 Модуль принятия решений — DMM

#### 📥 Обработка и статус запросов

> [!info] DMM
> **Запрос обрабатывается**
> ```text
> cassieadvanced custom false 13 <size=0>. . . . </size><align=center><size=21><color=#A6E3F7><u><b>[Модуль DMM]</b></color></u><br><color=white>Ваш запрос <color=yellow>поставлен в обработку.</color><br><size=0>............</size><br><color=white>Пожалуйста, ожидайте ответа системы.</color><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . your query has been put in process . please wait for system answer . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

> [!info] DMM
> **Запрос принят**
> ```text
> cassieadvanced custom false 12 <size=0>. . . . </size><align=center><size=21><color=#A6E3F7><u><b>[Модуль DMM]</b></color></u><br><color=white>Ваш запрос был <color=green>принят и одобрен</color>.<br><size=0>............</size><br>Пожалуйста, ожидайте.<size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . your query was accepted and authorized . please wait . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

> [!info] DMM
> **Запрос не распознан**
> ```text
> cassieadvanced custom false 11 <size=0>. . . . </size><align=center><size=21><color=#A6E3F7><u><b>[Модуль DMM]</b></color></u><br><color=white>Ваш запрос <color=red><b>не был распознан</b></color>.<br><size=0>........................................</size><br><color=white>Пожалуйста, <color=yellow>повторите</color>.</color><size=0> $pitch_0.4 .g4 $pitch_0.5 .g4 $pitch_1 . your query was not indentified . please repeat . $pitch_0.5 .g4 $pitch_0.4 .g4
> ```

> [!info] DMM
> **Запрос статуса (активировали тревогу без очевидной причины)**
> ```text
> cassieadvanced custom false 16 <size=0>. . . . </size><align=center><size=21><color=#A6E3F7><u><b>[Модуль DMM]</b></color></u><br><color=white>Зафиксирована активация <color=yellow>тревоги</color>.</color><br><size=0>........................................</size><br><color=red><b>Недостаточно данных</b></color> <color=white>для обработки запроса.</color><br><size=0>........................................................................</size><br><color=orange><b>Предоставьте обоснование и дополнительную информацию.</b></color><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . alarm activation detected . not enough data to process your query . $pitch_0.95 explain cause and report more information . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

> [!info] DMM
> **Отказ в окончании смены**
> ```text
> cassieadvanced custom false 13 <size=0>. . . . </size><align=center><size=21><color=#A6E3F7><u><b>[Модуль DMM]</b></u></color><br><color=white>В окончании смены <color=red><b>отказано</b></color>.<br><size=0>........................................</size><br><color=white>Работа есть абсолютно всегда.</color><br><size=0>........................................</size><br><color=orange><b>Выполняйте её.</b></color></color><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_0.95 . end of work is denied . . there is always absolute work . . execute it . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

#### 👥 Управление персоналом

> [!note] DMM
> **Планируется перевод новых сотрудников**
> ```text
> cassieadvanced custom false 12 <size=0>. . . . </size><align=center><size=21><color=#A6E3F7><u><b>[Модуль DMM]</b></color></u><br><color=white>Планируется <color=yellow>перевод персонала</color>.<br><size=0>........................................</size><br>Подготовьтесь к прибытию <color=green>новых сотрудников</color>.</color><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . personnel move designated . get ready for arrival of new personnel . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

> [!note] DMM
> **Запрос на пополнение штата отклонён**
> ```text
> cassieadvanced custom false 20 <size=0>. . . . </size><align=center><size=21><color=#A6E3F7><u><b>[Модуль DMM]</b></color></u><br><color=white>Запрос на пополнение штата <color=red><b>отклонён</b></color>.<br><size=0>........................................</size><br><color=white>В данный момент наблюдается дефицит квалифицированных кадров.<br><size=0>........................................................................</size><br><color=orange>Переводы в Зону-02 временно приостановлены</color>.<size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . personnel supply query rejected . $pitch_0.9 at this time low amount of personnel detected . personnel move to site 02 is paused for now . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

#### 🛡️ Запросы поддержки (Отказы)

> [!warning] DMM
> **Отказ в поддержке (Сил достаточно)**
> ```text
> cassieadvanced custom false 17 <size=0>. . . . </size><align=center><size=21><color=#A6E3F7><u><b>[Модуль DMM]</b></color></u><br><color=white>Запрос на поддержку <b><color=red>отклонён</b></color>.<br><size=0>........................................</size><br><color=white>Имеющихся сил <color=green>достаточно</color> для устранения угрозы.<br><size=0>........................................................................</size><br>Ликвидируйте её имеющимся составом.</color><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . support query rejected . current force is enough to neutralize the threat . $pitch_0.9 neutralize it with your current personnel . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

> [!warning] DMM
> **Отказ в поддержке (Нет наблюдателей)**
> ```text
> cassieadvanced custom false 17 <size=0>. . . . </size><align=center><size=21><color=#A6E3F7><u><b>[Модуль DMM]</b></color></u><br><color=white>В поддержке <color=red><b>отказано</b></color>.<br><size=0>........................................</size><br>В данный момент свободные мобильные группы отсутствуют.<br><size=0>........................................................................</size><br>Ликвидируйте угрозы имеющимся составом.<size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . support denied . $pitch_0.9 at this time no mobile group is available . neutralize the threat with current personnel . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

#### 🚨 Критические ситуации

> [!danger] DMM
> **Критический провал (Активация Мёртвой руки)**
> ```text
> cassieadvanced custom false 20 <size=0>. . . . </size><align=center><size=21><color=#A6E3F7><u><b>[Модуль DMM]</b></color></u><br><color=white>Лимит ресурсов исчерпан.</color><br><size=0>........................................</size><br><color=white>Угроза не устранена.<br>Вы <color=red><b>не справляетесь</b></color>. Объект признан <color=red><b>потерянным</b></color>.<br><size=0>........................................................................</size><br><color=orange>Запущен процесс активации протокола «Мёртвая рука».</color><size=0> $pitch_0.2 .g4 .g4 .g4 .g4 $pitch_1 . no supply left . threat is not terminated . you have failed . $pitch_0.9 the facility is now lost . initializing activation process of dead hand protocol . $pitch_0.2 .g4 .g4 .g4 .g4
> ```

> [!danger] DMM
> **Протокол «Новая Земля»**
> ```text
> cassieadvanced custom false 57 <size=0>. . . . </size><align=center><size=21><color=#A6E3F7><u><b>[Модуль DMM]</b></color></u><br><color=white>Директивой Совета О5 в Зоне-02 введён в действие протокол <color=yellow><b>«Новая Земля»</b></color>.<br><size=0>........................................................................</size><br>В связи с критическим нарушением условий содержания объект <color=red><b>признан утраченным</b></color>.<br><size=0>........................................................................</size><br>Все шлюзы и гермоворота <color=red><b>заблокированы</b></color> в целях недопущения прорыва аномалий на поверхность.<br><size=0>........................................................................</size><br>Инициирована экстренная <color=red><b>детонация Альфа-боеголовки</b></color> для ликвидации подземной части комплекса.<br><size=0>........................................................................</size><br>Эвакуация персонала <color=red><b>не производится</b></color>. Ручная отмена процедуры <color=red><b>заблокирована</b></color>.<br><size=0>........................................................................</size><br>Сохранение режима сдерживания — <color=green><b>безусловный приоритет Фонда.</b></color></color><size=0> $pitch_0.2 .g4 .g4 .g4 .g4 $pitch_0.95 . by executive order of o5 command . new earth protocol is now activated at site 02 . because of critical containment breach . the facility is now lost . every airlock and blast gate is on lockdown to stop breach of any anomaly to the surface . $pitch_0.9 emergency alpha warhead detonation is initiated for destruction of the complex below ground . $pitch_0.95 personnel evacuation is denied . manual override of procedure is disabled . containment mode is the absolute priority of the foundation . $pitch_0.2 .g4 .g4 .g4 .g4
> ```

---

### 💾 Модуль публичного оповещения — PAS

#### 🕓 Распорядок Комплекса

> [!example] PAS
> **Завершение смены**
> ```text
> cassieadvanced custom false 19 <size=0>. . . . </size><align=center><size=21><color=#A6E3F7><u><b>[Модуль PAS]</b></color></u><br>Ночная смена объявлена <b><color=red>завершенной</color></b>.<br><size=0>........................................</size><br>Комплекс переходит в <b><color=#F0E68C>режим ожидания</color></b> дневного персонала.<br><size=0>........................................................................</size><br><b><color=orange>Ночному составу немедленно покинуть объект.</color></b><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . previous personnel work is now completed . the complex is going into standby mode for day personnel . $pitch_1 previous personnel must leave the facility immediately . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

> [!example] PAS
> **Pizza**
> ```text
> cassieadvanced custom false 24 <size=0>. . . . </size><align=center><size=21><color=#A6E3F7><u><b>[Модуль PAS]</b></color></u><br><color=white>Внимание всем сотрудникам Комплекса.<br><size=0>........................................</size><br>Через <color=yellow>5 минут</color> начнётся плановый <color=orange>обеденный перерыв</color>.<br><size=0>........................................</size><br>Сегодня объявлен <color=green>День Пиццы</color>!<br><size=0>........................................</size><br>Желающим забрать порцию просьба пройти в <color=yellow>столовую</color>.</color><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . attention all complex personnel . in 5 minutes standard break will start . today is supply day . $pitch_0.9 personnel who want to take supply please proceed to main room . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

#### 🔬 Научная деятельность

> [!info] PAS
> **Обязательность экспериментов**
> ```text
> cassieadvanced custom false 20 <size=0>. . . . </size><align=center><size=21><color=#A6E3F7><u><b>[Модуль PAS]</b></color></u><br><color=white>Всем научным сотрудникам. Проведение экспериментов является <color=yellow>обязательным.</color><br><size=0>........................................................................</size><br><color=white>Уклонение от должностных обязанностей повлечет за собой <color=red><b>дисциплинарные меры.</b></color><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . to all scientist personnel . to execute test is necessary . $pitch_0.9 evasion of your job will result in prosecution . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

> [!info] PAS
> **Крайний срок отчетов (20 минут)**
> ```text
> cassieadvanced custom false 25 <size=0>. . . . </size><align=center><size=21><color=#A6E3F7><u><b>[Модуль PAS]</b></color></u><br><color=yellow>Всему научному персоналу.<br><size=0>........................................</size><br><color=white>Установлен крайний срок для отчетов по двум экспериментам.<br><size=0>........................................................................</size><br><color=white>Предоставить в течение <color=yellow>20 минут</color>.<br><size=0>........................................</size><br>Невыполнение будет расценено как <color=red><b>уклонение от обязанностей</b></color>.<size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . to all scientist personnel . last date has been designated for 2 test report . send report in 20 minutes . $pitch_0.9 failure to report will be accepted as evasion of your job . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

#### 👮 Прибытие

> [!quote] PAS
> **Новый персонал**
> ```text
> cassieadvanced custom false 14 <size=0>. . . . </size><align=center><size=21><color=#A6E3F7><u><b>[Модуль PAS]</b></color></u><br>Зарегистрировано прибытие <b><color=#4DFFB8>нового персонала</color></b><br><size=0>........................................</size><br>на <b><color=#F0E68C>Ворота Альфа</color></b>.<br><size=0>........................................</size><br>Службе Безопасности обеспечить сопровождение.</color></b><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . arrival of new personnel detected at gate alpha . $pitch_1 security personnel escort them . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```

> [!quote] PAS
> **Прибытие ОВБ**
> ```text
> cassieadvanced custom false 16 <size=0>. . . . </size><align=center><size=21><color=#A6E3F7><u><b>[Модуль PAS]</b></color></u><br>Зафиксировано прибытие <b><color=#708090>Отдела Внутренней Безопасности</color></b>.<br><size=0>........................................</size><br>Цель: <b><color=red>задержание ряда лиц</color></b>.<br><size=0>........................................................................</size><br><b><color=yellow>Персоналу Зоны<br>оказать полное содействие.</color></b><size=0> $pitch_0.2 .g5 $pitch_0.3 .g5 $pitch_1 . internal security division arrival detected . $pitch_0.9 target . arrest of some people . $pitch_1 site personnel give full aid and cooperate with them . $pitch_0.3 .g5 $pitch_0.2 .g5
> ```