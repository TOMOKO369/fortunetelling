document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');

    // Kyusei Data
    const STARS = {
        1: {
            name: '一白水星',
            desc: '水のように柔軟で、知性に溢れる年です。新しい流れがあなたを幸運へと導きます。',
            character: '柔軟で順応性が高く、どんな環境にも溶け込む才能があります。思慮深く、人の心を癒やす優しさを持っています。困難を乗り越える忍耐強さは人一倍です。',
            job: 'カウンセラー、文筆業、飲食関係、医療・福祉関係、研究職など、人と深く関わる仕事や専門性を活かす分野が適しています。'
        },
        2: {
            name: '二黒土星',
            desc: '大地のように堅実で、育成の力が宿ります。努力が実を結び、基盤が固まる素晴らしい時期です。',
            character: '真面目で誠実、慈愛に満ちた「母なる大地」のような人です。サポート能力に優れ、周囲を温かく育てることで信頼を集めます。',
            job: '教育関係、不動産、農業・園芸、事務職、看護師など、人を育てたり、生活の基盤を支えたりする仕事で輝きます。'
        },
        3: {
            name: '三碧木星',
            desc: '雷のような行動力と若々し発想が鍵。新しい挑戦が大きな成果を生む、飛躍の年となるでしょう。',
            character: '明るくエネルギッシュで、行動力抜群です。新しいものが大好きで、豊かな発想力で周囲を驚かせるアイデアマンです。',
            job: 'IT・通信関連、マスコミ、音楽・イベント関係、電気関係、企画職など、スピード感と発想力を活かせる分野が天職です。'
        },
        4: {
            name: '四緑木星',
            desc: '風のように軽やかで、良縁に恵まれます。人との繋がりが幸運を運び、全てがスムーズに整います。',
            character: '社交的で人当たりが良く、誰からも愛されるバランサーです。風のように爽やかで、人と人を繋ぐ調整役として才覚を発揮します。',
            job: '営業職、旅行業、貿易関係、デザイン、仲介業など、人脈を広げたり、遠方と関わったりする仕事で成功します。'
        },
        5: {
            name: '五黄土星',
            desc: '帝王の星。強力なリーダーシップと支配力を発揮できます。中心人物として周囲を動かす力が漲っています。',
            character: '強い意志と圧倒的なリーダーシップを持つ実力者です。情に厚く、困っている人を放っておけない親分肌・姉御肌の魅力があります。',
            job: '経営者、政治家、プロデューサー、土木建築、古物商など、全体を統率したり、ゼロから何かを生み出したりする仕事が向いています。'
        },
        6: {
            name: '六白金星',
            desc: '天の恵みを受ける高貴な星。完成と充実のエネルギーに満ち、目上の人からの引き立てが期待できます。',
            character: '責任感が強く、高潔で完璧を目指す努力家です。正義感が強く、リーダーとして組織を率いるカリスマ性を持っています。',
            job: '公務員、法律関係、金融業、自動車・機械関連、スポーツ選手など、責任ある立場や高いスキルを要する分野で活躍します。'
        },
        7: {
            name: '七赤金星',
            desc: '喜びと豊かさの星。社交性が開花し、金運や恋愛運が絶好調。楽しい出来事が目白押しです。',
            character: '愛嬌があり、話術に優れた社交の天才です。人を喜ばせることが得意で、あなたの周りはいつも笑顔が絶えません。',
            job: '接客・サービス業、芸能・タレント、金融、飲食業、歯科医など、人を楽しませたり、コミュニケーション能力を活かす仕事が最高です。'
        },
        8: {
            name: '八白土星',
            desc: '山のような不動の強さと、変化の力。良い方向への「改革」が成功し、資産や財産が増える好機です。',
            character: 'どっしりと構えた安定感があり、意志が固い人です。変化を恐れず、目標に向かって着実に積み重ねることで大きな山を築きます。',
            job: '公務員、建築・不動産、ホテル業、銀行員、整体・整骨院など、安定感と着実な積み重ねが求められる仕事で成功します。'
        },
        9: {
            name: '九紫火星',
            desc: '太陽のような輝きと直感力。あなたの才能が脚光を浴び、名誉や評価が得られる情熱的な時期です。',
            character: '華やかで情熱的、鋭い直感力と美的センスの持ち主です。頭の回転が速く、先見の明があり、常に時代の最先端を行きます。',
            job: '美容・ファッション、医師・薬剤師、IT・Webデザイン、学者、芸術家など、知性とセンス、または「美」に関わる分野が適職です。'
        }
    };

    // Sukuyo (Simplified 27 Inns for Demo)
    const INNS = [
        "昴宿 (すばる)", "畢宿 (あめふり)", "觜宿 (とろき)", "参宿 (からすき)", "井宿 (ちちり)", "鬼宿 (たまほめ)", "柳宿 (ぬりこ)", "星宿 (ほとほり)", "張宿 (ちりこ)", "翼宿 (たすき)", "軫宿 (みつかけ)",
        "角宿 (すぼし)", "亢宿 (あみ)", "氐宿 (とも)", "房宿 (そい)", "心宿 (なかご)", "尾宿 (あしたれ)", "箕宿 (み)", "斗宿 (ひきつ)", "女宿 (うるき)", "虚宿 (とみて)", "危宿 (うみ)", "室宿 (はつい)", "壁宿 (なまめ)", "奎宿 (とかき)", "婁宿 (たたら)", "胃宿 (えきえ)"
    ];

    const SUKUYO_DESC = [
        "優雅で芸術的な才能に恵まれています。周囲を魅了するカリスマ性があり、名声を得る運命にあります。",
        "堅実で粘り強く、必ず目標を達成する力を持っています。一歩一歩着実に財を成す、大器晩成の素晴らしい運気です。",
        "知的好奇心が旺盛で、言葉の才能があります。コミュニケーション能力が高く、多くの人に愛される存在です。",
        "エネルギッシュで革新的なアイデアの持ち主。新しい時代を切り開く力があり、常にエキサイティングな人生を歩めます。",
        "几帳面で理性的、そして直感力も鋭いタイプ。物事の本質を見抜く力があり、重要なポジションで活躍できます。",
        "神秘的な魅力と深い慈愛に満ちています。直感が冴え渡り、不思議な幸運に守られる特別な星の下にあります。",
        "情熱的で、独自の信念を持つ強さがあります。困難を乗り越えるたびに大きく成長し、リーダーとしての資質が開花します。",
        "地道な努力を惜しまない働き者。誠実さが周囲の信頼を集め、確実に地位と名声を築き上げることができます。",
        "華やかでドラマチックな人生の主役。人を惹きつける魅力にあふれ、人気運と勝負強さは抜群です。",
        "完璧主義で高い理想を掲げるあなた。海外や遠方との縁深く、広い世界で羽ばたくことで運気が最高潮に達します。",
        "社交的で柔軟性があり、どんな環境でも愛されます。癒やしの力があり、多くの友人に恵まれる幸福な人生です。",
        "純粋でロマンチスト、そして美的センスが抜群。芸術や創造的分野で才能を発揮し、美しいものに囲まれて過ごせます。",
        "正義感が強く、信念を貫く強さを持っています。リーダーシップを発揮し、組織やグループを成功へと導くでしょう。",
        "決断力と行動力に優れた頼れる存在。ここぞという時の勝負強さは天下一品で、大きなチャンスをものにします。",
        "豊かな財運と愛情運に恵まれた、生まれながらの幸運体質。何をしてもうまくいく、恵まれた星の下にいます。",
        "洞察力が鋭く、人の心を読む才能があります。誰からも慕われる相談役として、精神的な充足を得られるでしょう。",
        "武士のような潔さと強さを秘めています。競争に強く、ライバルに打ち勝って勝利を掴み取るパワーがあります。",
        "自由を愛し、独立心旺盛な開拓者。束縛を嫌い、自分の力で道を切り開くことで最大の幸運を掴みます。",
        "カリスマ性と精神性を兼ね備えています。多くの人々を導く指導者として、尊敬と名声を集めるでしょう。",
        "学問や研究の分野で才能を発揮します。探究心が深く、一つの道を極めることで大きな成果を上げられます。",
        "感受性が豊かで、精神世界との繋がりが強いタイプ。直感を信じることで、危機を回避し幸運を引き寄せます。",
        "エキセントリックで独創的な発想の持ち主。常識にとらわれないアイデアが評価され、独自の成功を収めます。",
        "エネルギッシュで豪快、そして親分肌。多くの人を率いて大きなプロジェクトを成し遂げる器の大きさがあります。",
        "温厚で平和を愛する守り神のような存在。学術や文化的な分野で成功し、穏やかで満たされた人生を送れます。",
        "高潔で品格があり、精神的な豊かさを大切にします。生まれながらの気品が、良縁と幸運を引き寄せます。",
        "勇敢で正義感が強く、曲がったことが大嫌い。その真っ直ぐな姿勢が多くの協力者を生み、成功への道を照らします。",
        "独立独歩の精神と、強靭な忍耐力の持ち主。困難であればあるほど燃え上がり、必ず逆転勝利を収める強運を持っています。"
    ];

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const dateStr = document.getElementById('birthdate').value;
        if (!dateStr) return;

        const date = new Date(dateStr);
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        const day = date.getDate();

        // 1. Calculate Kyusei
        // Setsubun check (approx Feb 4). If before Feb 4, treat as prev year.
        let kYear = year;
        if (month === 1 || (month === 2 && day < 4)) {
            kYear = year - 1;
        }

        // Sum digits
        let sum = 0;
        let yStr = kYear.toString();
        for (let char of yStr) sum += parseInt(char);
        // Reduce to single digit
        while (sum > 9) {
            let s2 = 0;
            let sStr = sum.toString();
            for (let char of sStr) s2 += parseInt(char);
            sum = s2;
        }

        let starNum = 11 - sum;
        if (starNum > 9) starNum -= 9;
        if (starNum <= 0) starNum += 9; // Should not happen with 11-sum usually but safe check

        // 2. Calculate Sukuyo (Deterministic approximation)
        // (Year + Month*30 + Day) % 27
        const seed = Math.abs(kYear + (month * 30) + day);
        const innIndex = seed % 27;

        // Display Data
        const kResult = STARS[starNum];
        const sInnName = INNS[innIndex];
        const sDesc = SUKUYO_DESC[innIndex];

        document.getElementById('kyusei-name').textContent = kResult.name;
        document.getElementById('kyusei-desc').textContent = kResult.desc;
        document.getElementById('kyusei-character').textContent = kResult.character;
        document.getElementById('kyusei-job').textContent = kResult.job;

        document.getElementById('sukuyo-name').textContent = sInnName;
        document.getElementById('sukuyo-desc').textContent = sDesc;

        // 3. Generate 1 Year Wave
        const barContainer = document.getElementById('luck-graph');
        barContainer.innerHTML = ''; // clear

        // Months
        const monthNames = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];
        let currentMonthIdx = new Date().getMonth();

        // Generate a "Positive" wave (mostly high, some variation)
        for (let i = 0; i < 12; i++) {
            let mIdx = (currentMonthIdx + i) % 12;
            let mName = monthNames[mIdx];

            // Random height between 60% and 100%
            let height = 60 + Math.floor(Math.random() * 40);

            const bar = document.createElement('div');
            bar.className = 'bar';
            bar.style.height = '0%'; // animate from 0

            const label = document.createElement('span');
            label.textContent = mName;

            bar.appendChild(label);
            barContainer.appendChild(bar);

            // Animate
            setTimeout(() => {
                bar.style.height = height + '%';
            }, 100 + (i * 100));
        }

        // Show Section
        const resultSection = document.querySelector('.result-section');
        resultSection.style.display = 'block';

        // Scroll to results
        resultSection.scrollIntoView({ behavior: 'smooth' });

        setTimeout(() => {
            resultSection.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
        }, 100);
    });

    // Intersection Observer for animations on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
});
