export type Locale = "ja" | "en" | "zh";

export const dictionaries: Record<Locale, Record<string, string>> = {
  ja: {
    // Splash
    "splash.enter": "▶ ENTER",
    "splash.soundOn": "♪ SOUND ON",

    // Hero
    "hero.title": "養老昆虫クラブ",
    "hero.subtitle": "養老孟司先生の周りにいる虫好きたちの集まりです",

    // About
    "about.label": "About",
    "about.body1":
      "養老孟司先生の周りにいる虫好きたち。集まる機会が結構あります。こうなったら、と養老先生公認で遊んでまいります。ロゴはメンバーの一人、グラフィックデザイナーの佐藤卓さんのボランティア制作です。虫周りの楽しい情報を発信していきます。",
    "about.body2":
      "養老先生が虫採りを一緒にする虫屋たち、建長寺の虫塚を一緒に作った仲間たち、さまざまな虫の展示で一緒に動いた人たち。そんな人たちがメンバーです。生きもの、特に昆虫を採ったり見たり、そこから何か表現したり制作したり。そんな集まりです。",

    // Exhibition
    "exhibition.label": "Exhibition",
    "exhibition.title": "養老孟司と小檜山賢二の虫展",
    "exhibition.venue": "九州芸文館（福岡・筑後）",
    "exhibition.date": "2026.12.6 (日) — 2027.1.17 (日)",
    "exhibition.note":
      "虫展は12月6日から2027年1月17日まで、福岡・九州芸文館で開催します。岡山県立美術館の会期は11月29日に閉幕しました。養老昆虫クラブは本展に協力&応援中！",
    "exhibition.officialSite": "九州芸文館 公式",
    "exhibition.organizer": "企画協力・クレヴィス",
    "venue.address": "所在地",
    "venue.addressValue": "福岡県筑後市大字津島1131（筑後広域公園芸術文化交流施設）",
    "venue.hours": "開場",
    "venue.hoursValue": "10:00 — 17:00（入場は16:30まで）",
    "venue.closed": "休館",
    "venue.closedValue": "月曜日（祝日の場合は翌日。1月11日は開館）、12月28日〜1月4日",
    "venue.admission": "観覧料",
    "venue.admissionValue": "一般 1,000円 ／ 高・大学生 500円 ／ 小・中学生 300円",
    "events.endedNote": "以下は東京・恵比寿会場（2026年3月21日〜5月24日）の催しです。すべて終了しました。九州芸文館での催しは、九州芸文館の公式でご確認ください。",
    "record.label": "Record",
    "record.title": "東京会期の記録",
    "record.daysNum": "56",
    "record.visitorsNum": "約2万",
    "record.talksNum": "15",
    "record.speakersNum": "10",
    "exhibition.posterNote": "※ ポスターは東京会場のものです",
    "record.days": "日間の会期",
    "record.visitors": "人が来場",
    "record.talks": "回のトーク",
    "record.speakers": "名の登壇者",

    // Events
    "events.label": "Events",
    "events.lecture": "講演会「ぼくたちの人生は虫で決まっている」",
    "events.lectureSpeakers": "奥本大三郎 × 小檜山賢二",
    "events.lectureDate": "4月11日（土）開場 13:30　開演 14:00",
    "events.lectureVenue": "1Fホール",
    "events.galleryTalk": "ギャラリートーク",
    "events.galleryTalkVenue": "地下1階展示室",
    "events.latestInfo": "最新情報はクレヴィスHPでご確認ください",

    // Tour
    "tour.label": "Tour",
    "tour.title": "全国巡回スケジュール",
    "tour.now": "開催中",
    "tour.ended": "大盛況にて終了",
    "tour.countdown": "あと{n}日",

    // Media
    "media.label": "Media",
    "media.title": "メディアで紹介されました",

    // Ambassador
    "ambassador.label": "Ambassador",
    "ambassador.title": "虫展アンバサダー",
    "ambassador.name": "片田陽依",
    "ambassador.description":
      "昆虫が大好き。YouTube「ひよりの虫日記」で虫の魅力を発信中。TOKYO FM「リリー・フランキー スナック ラジオ」に虫展アンバサダーとして出演！",

    // Theme Song
    "theme.label": "Theme Song",
    "theme.title": "「むしのいどころ」",
    "theme.artist": "すてぃぎもろく",
    "theme.presents": "養老昆虫クラブ presents 虫展テーマソング",
    "theme.bio":
      "2023年に電源を入れられたパニックロックバンド。直井幸太、蛙優太、親方の3人が音楽・映像・ビジュアルすべてを自ら手がける。",

    // Event Photo
    "eventPhoto.caption": "2026.4.4 講演会の様子",
    "eventPhoto.note":
      "出展のふたりのトークの最後に、片田陽依さんアンバサダー就任の発表も",

    // Footer
    "footer.followUs": "Follow Us",
    "footer.followNote": "最新情報はXでチェック！",
    "footer.copyright": "© 養老昆虫クラブ",
    "footer.lastUpdated": "最終更新",

    // Bugs
    "bugs.collected": "匹捕獲！",
    "bugs.goal": "100匹つかまえよう！",

    // Newspaper
    "newspaper.label": "Newspaper",
    "newspaper.title": "養老昆虫クラブ新聞",
    "newspaper.lead1":
      "虫と自然を愛する有志がつくる小さな新聞です。「養老孟司と小檜山賢二の虫展」の会場で配布してきた紙の新聞を、こちらでもWeb版・PDFでお読みいただけます。九州芸文館での配布は、追ってまたお知らせします。",
    "newspaper.lead2":
      "ゆるくつくっています。決まったスケジュールはありませんが、号を重ねるごとに、ここに並べていきます。",
    "newspaper.distribution":
      "紙の新聞は会場限定配布。お近くの方はぜひ会場でお手に取ってみてください。でもたまにしか配布していないのでご了承ください。",
    "newspaper.latest": "Latest Issue",
    "newspaper.read": "読む（Web版）",
    "newspaper.readPdf": "読む（PDF）",
    "newspaper.printNote":
      "PDFはA3またはB4でプリントすると会場と同じ紙面で読めます。",
    "newspaper.backissues": "Back Issues",
    "newspaper.comingSoon":
      "次号、準備中。号を重ねるごとにここに並びます。",
  },

  en: {
    // Splash
    "splash.enter": "▶ ENTER",
    "splash.soundOn": "♪ SOUND ON",

    // Hero
    "hero.title": "Yoro Insect Club",
    "hero.subtitle":
      "A gathering of bug lovers around Prof. Takeshi Yoro",

    // About
    "about.label": "About",
    "about.body1":
      "We are a group of insect enthusiasts who gather around Professor Takeshi Yoro. With his official blessing, we enjoy all things related to bugs. Our logo was created by member Taku Sato, a graphic designer. We share fun information about the world of insects.",
    "about.body2":
      "Our members include bug collectors who go hunting with Prof. Yoro, friends who built the Insect Memorial at Kenchoji Temple, and collaborators from various insect exhibitions. We collect, observe, and create—all inspired by living creatures, especially insects.",

    // Exhibition
    "exhibition.label": "Exhibition",
    "exhibition.title":
      "Takeshi Yoro & Kenji Kohiyama: The Insect Exhibition",
    "exhibition.venue":
      "Kyushu Geibunkan (Chikugo, Fukuoka)",
    "exhibition.date": "2026.12.6 (Sun) — 2027.1.17 (Sun)",
    "exhibition.note":
      "The exhibition opens at Kyushu Geibunkan in Fukuoka on 6 December and runs through 17 January 2027. The run at the Okayama Prefectural Museum of Art closed on 29 November. Yoro Insect Club is supporting this exhibition!",
    "exhibition.officialSite": "Kyushu Geibunkan (Official)",
    "exhibition.organizer": "Crevis (Planning)",
    "venue.address": "Address",
    "venue.addressValue": "1131 Oaza Tsushima, Chikugo, Fukuoka",
    "venue.hours": "Hours",
    "venue.hoursValue": "10:00 — 17:00 (last entry 16:30)",
    "venue.closed": "Closed",
    "venue.closedValue": "Mondays (or the following day if Monday is a holiday; open 11 Jan), and 28 Dec – 4 Jan",
    "venue.admission": "Admission",
    "venue.admissionValue": "Adults ¥1,000 / High school & university ¥500 / Elementary & junior high ¥300",
    "events.endedNote": "The events below took place at the Tokyo (Ebisu) venue, 21 March – 24 May 2026, and have all finished. For events at Kyushu Geibunkan, please check the venue's official site.",
    "record.label": "Record",
    "record.title": "The Tokyo run, in numbers",
    "record.daysNum": "56",
    "record.visitorsNum": "~20,000",
    "record.talksNum": "15",
    "record.speakersNum": "10",
    "exhibition.posterNote": "* Poster from the Tokyo venue",
    "record.days": "days",
    "record.visitors": "visitors",
    "record.talks": "talks",
    "record.speakers": "speakers",

    // Events
    "events.label": "Events",
    "events.lecture":
      'Lecture: "Our Lives Are Determined by Insects"',
    "events.lectureSpeakers": "Daisaburo Okumoto × Kenji Kohiyama",
    "events.lectureDate": "Apr 11 (Sat) Doors 13:30 / Start 14:00",
    "events.lectureVenue": "1F Hall",
    "events.galleryTalk": "Gallery Talk",
    "events.galleryTalkVenue": "B1F Exhibition Room",
    "events.latestInfo": "Check Crevis HP for latest info",

    // Tour
    "tour.label": "Tour",
    "tour.title": "National Tour Schedule",
    "tour.now": "NOW",
    "tour.ended": "CLOSED",
    "tour.countdown": "{n} days left",

    // Media
    "media.label": "Media",
    "media.title": "Featured in the media",

    // Ambassador
    "ambassador.label": "Ambassador",
    "ambassador.title": "Exhibition Ambassador",
    "ambassador.name": "Hiyori Katada",
    "ambassador.description":
      'Insect lover. Shares the joy of insects on YouTube "Hiyori\'s Bug Diary". Featured on TOKYO FM as exhibition ambassador!',

    // Theme Song
    "theme.label": "Theme Song",
    "theme.title": '"Mushi no Idokoro"',
    "theme.artist": "Stigimoroku",
    "theme.presents":
      "Yoro Insect Club presents — Exhibition Theme Song",
    "theme.bio":
      "A panic rock band activated in 2023. Kota Naoi, Yuta Kaeru, and Oyakata produce all music, visuals, and videos themselves.",

    // Event Photo
    "eventPhoto.caption": "2026.4.4 Lecture Event",
    "eventPhoto.note":
      "At the close of the talk by the two exhibiting artists, Yoi Katada was announced as ambassador.",

    // Footer
    "footer.followUs": "Follow Us",
    "footer.followNote": "Follow us on X for the latest updates!",
    "footer.copyright": "© Yoro Insect Club",
    "footer.lastUpdated": "Last updated",

    // Bugs
    "bugs.collected": " caught!",
    "bugs.goal": "Catch 100 bugs!",

    // Newspaper
    "newspaper.label": "Newspaper",
    "newspaper.title": "Yoro Insect Club Newspaper",
    "newspaper.lead1":
      "A small newspaper made by insect-loving friends. The paper edition has been distributed at the venues of the “Takeshi Yoro & Kenji Kohiyama Insect Exhibition”, and the web and PDF versions are available here. We will announce distribution at Kyushu Geibunkan later.",
    "newspaper.lead2":
      "We make this casually—no fixed schedule. New issues will appear here as they happen.",
    "newspaper.distribution":
      "The paper edition is venue-only. If you’re nearby, please pick up a copy at the museum—though distribution is occasional, so no guarantees.",
    "newspaper.latest": "Latest Issue",
    "newspaper.read": "Read (Web)",
    "newspaper.readPdf": "Read (PDF)",
    "newspaper.printNote":
      "Print the PDF on A3 or B4 for the same broadsheet experience.",
    "newspaper.backissues": "Back Issues",
    "newspaper.comingSoon":
      "Next issue coming. Future issues will be listed here.",
  },

  zh: {
    // Splash
    "splash.enter": "▶ 进入",
    "splash.soundOn": "♪ 开启声音",

    // Hero
    "hero.title": "养老昆虫俱乐部",
    "hero.subtitle": "聚集在养老孟司先生身边的昆虫爱好者们",

    // About
    "about.label": "关于我们",
    "about.body1":
      "我们是聚集在养老孟司先生身边的昆虫爱好者。经常有聚会的机会，于是在养老先生的认可下，我们一起享受昆虫的乐趣。标志由成员之一、平面设计师佐藤卓先生义务制作。我们将发布关于昆虫的有趣信息。",
    "about.body2":
      "我们的成员包括与养老先生一起捕虫的虫友、一起在建长寺建造虫冢的伙伴、以及在各种昆虫展览中共同合作的人们。我们采集、观察生物，尤其是昆虫，并从中进行表达和创作。",

    // Exhibition
    "exhibition.label": "展览",
    "exhibition.title": "养老孟司与小桧山贤二的虫展",
    "exhibition.venue": "九州艺文馆（福冈・筑后）",
    "exhibition.date": "2026.12.6 (周日) — 2027.1.17 (周日)",
    "exhibition.note":
      "虫展将于12月6日至2027年1月17日在福冈・九州艺文馆展出。冈山县立美术馆的展期已于11月29日结束。养老昆虫俱乐部正在协助和支持本展！",
    "exhibition.officialSite": "九州艺文馆（官方）",
    "exhibition.organizer": "企划协力・Crevis",
    "venue.address": "地址",
    "venue.addressValue": "福冈县筑后市大字津岛1131",
    "venue.hours": "开馆",
    "venue.hoursValue": "10:00 — 17:00（16:30停止入场）",
    "venue.closed": "休馆",
    "venue.closedValue": "周一（逢节假日顺延至次日；1月11日开馆）、12月28日〜1月4日",
    "venue.admission": "门票",
    "venue.admissionValue": "普通 1,000日元 ／ 高中大学生 500日元 ／ 中小学生 300日元",
    "events.endedNote": "以下是东京・惠比寿会场（2026年3月21日〜5月24日）的活动，均已结束。九州艺文馆的活动详情请查阅九州艺文馆官网。",
    "record.label": "Record",
    "record.title": "东京展期的数字",
    "record.daysNum": "56",
    "record.visitorsNum": "约2万",
    "record.talksNum": "15",
    "record.speakersNum": "10",
    "exhibition.posterNote": "※ 海报为东京会场版本",
    "record.days": "天展期",
    "record.visitors": "人到场",
    "record.talks": "场讲座",
    "record.speakers": "位讲者",

    // Events
    "events.label": "活动",
    "events.lecture": "讲演会「我们的人生由虫决定」",
    "events.lectureSpeakers": "奥本大三郎 × 小桧山贤二",
    "events.lectureDate": "4月11日（周六）开场 13:30 开演 14:00",
    "events.lectureVenue": "1F大厅",
    "events.galleryTalk": "展览导览",
    "events.galleryTalkVenue": "地下1层展览室",
    "events.latestInfo": "请在Crevis官网确认最新信息",

    // Tour
    "tour.label": "巡展",
    "tour.title": "全国巡展日程",
    "tour.now": "展出中",
    "tour.ended": "圆满结束",
    "tour.countdown": "还有{n}天",

    // Media
    "media.label": "媒体",
    "media.title": "媒体报道",

    // Ambassador
    "ambassador.label": "大使",
    "ambassador.title": "虫展大使",
    "ambassador.name": "片田阳依",
    "ambassador.description":
      "热爱昆虫。在YouTube「阳依的虫日记」中传播昆虫的魅力。作为虫展大使出演TOKYO FM节目！",

    // Theme Song
    "theme.label": "主题曲",
    "theme.title": "「虫之所在」",
    "theme.artist": "Stigimoroku",
    "theme.presents": "养老昆虫俱乐部 出品 — 虫展主题曲",
    "theme.bio":
      "2023年激活的恐慌摇滚乐队。直井幸太、蛙优太、亲方三人亲自打造所有音乐、影像和视觉。",

    // Event Photo
    "eventPhoto.caption": "2026.4.4 讲演会现场",
    "eventPhoto.note":
      "参展两人对谈的最后，还发布了片田阳依就任大使的消息。",

    // Footer
    "footer.followUs": "关注我们",
    "footer.followNote": "在X上关注我们获取最新信息！",
    "footer.copyright": "© 养老昆虫俱乐部",
    "footer.lastUpdated": "最后更新",

    // Bugs
    "bugs.collected": " 只已捕获！",
    "bugs.goal": "捕捉100只虫子吧！",

    // Newspaper
    "newspaper.label": "报纸",
    "newspaper.title": "养老昆虫俱乐部报纸",
    "newspaper.lead1":
      "由热爱昆虫与自然的伙伴们制作的小报。在「养老孟司与小桧山贤二的虫展」各会场派发的纸质报纸，亦可在此以网页版与PDF版阅读。九州艺文馆的派发情况将另行通知。",
    "newspaper.lead2":
      "我们悠闲地制作着这份报纸，没有固定的发刊计划。新一期出来时会陆续在此显示。",
    "newspaper.distribution":
      "纸质报纸仅在会场限定派发。在附近的朋友请到会场取阅。但派发并非常态，敬请理解。",
    "newspaper.latest": "最新号",
    "newspaper.read": "阅读（网页版）",
    "newspaper.readPdf": "阅读（PDF）",
    "newspaper.printNote":
      "PDF以A3或B4打印，可获得与会场相同的版面体验。",
    "newspaper.backissues": "往期",
    "newspaper.comingSoon":
      "下一期筹备中，更多期数将在此显示。",
  },
};
