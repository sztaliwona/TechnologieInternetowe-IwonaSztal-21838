//baza danych (dynamicznych treści)
const articlesContent = {
    1: { 
        title: "Wielki remont skrzyżowania w centrum Lublina. Korki sparaliżują miasto?", 
        author: "Tomasz Kowalski", date: "12.06.2026, 14:30", category: "Lublin", 
        image: "images/remont-Lublin.jpg", 
        lead: "Od najbliższego poniedziałku rusza długo wyczekiwana przebudowa jednego z kluczowych węzłów komunikacyjnych w mieście. Urzędnicy apelują o omijanie centrum.", 
        content: `
            <h2>Harmonogram prac i zamknięcia ulic</h2>
            <p>Mieszkańcy Lublina muszą uzbroić się w cierpliwość. Prace remontowe na głównym skrzyżowaniu mają potrwać co najmniej trzy miesiące. W pierwszym etapie całkowicie wyłączony z ruchu zostanie prawy pas jezdni, co doprowadzi do paraliżu w godzinach szczytu. Zachęcamy do zapoznania się z oficjalnym planem objazdów miejskich w celu uniknięcia największych zatorów drogowych.</p>
            <h3>Zmiany w komunikacji miejskiej</h3>
            <p>Zarząd Transportu Miejskiego ogłosił już tymczasowe zmiany tras dla kilkunastu linii autobusowych i trolejbusowych. Część przystanków w obrębie placu budowy zostanie zawieszona do odwołania.</p>
            <ul>
                <li>Linie 15, 55 i 151 - pojadą objazdem przez ul. Nadbystrzycką.</li>
                <li>Linia 26 - kursowanie skrócone do węzła przesiadkowego.</li>
            </ul>
            <h2>Głosy zaniepokojonych mieszkańców</h2>
            <p>Nie wszyscy są zadowoleni z terminu rozpoczęcia prac. <i>"Dlaczego remontują główne skrzyżowanie tuż przed powrotem studentów na uczelnie?"</i> - pyta pani Anna, mieszkanka osiedla LSM.</p>
            <h4>Wypowiedź rzecznika Ratusza</h4>
            <p>Przedstawiciel Urzędu Miasta tłumaczy, że inwestycja musiała rozpocząć się we wrześniu, aby wykonawca mógł wykorzystać unijne dofinansowanie, które wygasa z końcem roku budżetowego.</p>
        ` 
    },
    2: { 
        title: "ALARM24: Pożar magazynu tekstylnego pod Puławami. Na miejscu 10 zastępów straży", 
        author: "Anna Nowak", date: "12.06.2026, 22:45", category: "ALARM24", 
        image: "images/pożar-Puławy.jpg", 
        lead: "Gęsty, czarny dym widać z odległości kilkunastu kilometrów. Służby ratunkowe walczą z żywiołem.", 
        content: `
            <h2>Dramatyczna akcja gaśnicza nocą</h2>
            <p>Zgłoszenie o pożarze wpłynęło do dyżurnego stanowiska kierowania tuż przed godziną 22:00. Ogień błyskawicznie zajął halę, w której składowane były materiały łatwopalne. Sytuacja jest trudna ze względu na silny wiatr. Akcja gaśnicza może potrwać do rana.</p>
            <h3>Brak poszkodowanych</h3>
            <p>Na ten moment służby nie informują o żadnych ofiarach śmiertelnych ani rannych. Z informacji przekazanych przez zarządcę obiektu wynika, że w momencie wybuchu pożaru na terenie magazynu nie przebywali pracownicy.</p>
            <h2>Przyczyny wybuchu ognia nieznane</h2>
            <p>Strażacy skupiają się obecnie na obronie sąsiednich budynków produkcyjnych. Dopiero po ugaszeniu pożaru do pracy będą mogli przystąpić biegli z zakresu pożarnictwa.</p>
        ` 
    },
    3: { 
        title: "Nowe ścieżki rowerowe w Zamościu. Połączą osiedla z Roztoczańskim Parkiem", 
        author: "Janusz Roztocki", date: "11.06.2026, 12:15", category: "Zamość", 
        image: "images/rower-Zamość.jpg", 
        lead: "Inwestycja warta kilka milionów złotych ułatwi poruszanie się cyklistom i przyciągnie turystów. Prace ruszą jeszcze w tym miesiącu.", 
        content: `
            <h2>Zielona transformacja miasta</h2>
            <p>Zamość stawia na ekologię i aktywny wypoczynek. Nowa trasa rowerowa będzie miała asfaltową nawierzchnię, energooszczędne oświetlenie LED oraz specjalne miejsca odpoczynku dla rowerzystów wyposażone w stacje naprawcze.</p>
            <h3>Nowy szlak turystyczny</h3>
            <p>Ścieżka zacznie się na osiedlu Planty i poprowadzi prosto w kierunku granic miasta, stając się naturalnym łącznikiem z głównymi szlakami Roztoczańskiego Parku Narodowego.</p>
            <h2>Koszty i źródła finansowania</h2>
            <p>Zarząd Dróg Grodzkich szacuje całkowity koszt inwestycji na blisko 4,5 miliona złotych. Znacząca część tej kwoty pochodzi z funduszy celowych Unii Europejskiej na rozwój ekologicznego transportu.</p>
        ` 
    },
    4: { 
        title: "ALARM24: Zderzenie trzech aut na trasie Lublin - Chełm. Droga zablokowana", 
        author: "Kamil Nałęcz", date: "11.06.2026, 18:20", category: "ALARM24", 
        image: "images/wypadek-LublinChełm.jpg", 
        lead: "Policja wyznaczyła objazdy przez Łęczną. Na miejscu pracują służby medyczne.", 
        content: `
            <h2>Szczegóły wypadku na DK 12</h2>
            <p>Ze wstępnych ustaleń policji wynika, że kierujący pojazdem nie dostosował prędkości do warunków panujących na drodze, stracił panowanie nad kierownicą i zjechał na przeciwległy pas ruchu, gdzie zderzył się czołowo z jadącą z naprzeciwka ciężarówką.</p>
            <h3>Działania ratowników medycznych</h3>
            <p>Z samochodów osobowych strażacy musieli wycinać poszkodowanych przy użyciu ciężkiego sprzętu hydraulicznego. Najciężej ranny kierowca został przetransportowany śmigłowcem LPR do szpitala klinicznego w Lublinie.</p>
            <h2>Ogromne utrudnienia w ruchu</h2>
            <p>Droga krajowa nr 12 będzie zablokowana co najmniej przez 5 godzin. Służby kierują ruch tranzytowy objazdami przez pobliskie wsie, jednak zator ma już kilka kilometrów długości.</p>
            <h4>Apel drogówki</h4>
            <p>Policja przypomina o zachowaniu bezpiecznej odległości i dostosowaniu prędkości – padający od rana deszcz drastycznie wydłużył drogę hamowania.</p>
        ` 
    },
    5: { 
        title: "Dni Chełma 2026: Poznaliśmy pełną listę gwiazd. Kto wystąpi na scenie?", 
        author: "Marta Chełmska", date: "10.06.2026, 09:00", category: "Chełm", 
        image: "images/dni-Chełma.jpg", 
        lead: "Prezydent miasta odsłonił karty. Tegoroczne święto miasta zapowiada się wyjątkowo hucznie.", 
        content: `
            <h2>Pop, Rock i Hip-Hop</h2>
            <p>Na chełmskiej scenie zlokalizowanej przy placu Łuczkowskiego zobaczymy czołowych artystów polskiej estrady. Oprócz koncertów zaplanowano festiwal smaków, wesołe miasteczko dla dzieci oraz nocny pokaz laserów.</p>
            <h3>Piątek – dzień rockowy</h3>
            <p>Wydarzenie zainaugurują mocne, gitarowe brzmienia. Headlinerem pierwszego dnia będzie legendarny zespół Kult, który zagra swoje największe przeboje akustycznie.</p>
            <h2>Sobota i Niedziela z muzyką rozrywkową</h2>
            <p>Główny koncert sobotni będzie należał do Sanah oraz Dawida Podsiadło. Organizatorzy spodziewają się rekordowej frekwencji.</p>
        ` 
    },
    6: { 
        title: "ALARM24: Silny wiatr zerwał dach z budynku w powiecie łubartowskim", 
        author: "Anna Nowak", date: "11.06.2026, 21:10", category: "ALARM24", 
        image: "images/zerwany-dach.jpg" , 
        lead: "Strażacy w całym regionie mają pełne ręce roboty. Przez województwo lubelskie przechodzi potężny front burzowy.", 
        content: `
            <h2>Skutki nawałnicy w regionie</h2>
            <p>Większość interwencji dotyczy powalonych drzew blokujących lokalne drogi oraz zerwanych linii energetycznych. W samym Łubartowie i okolicach bez prądu pozostaje obecnie kilkaset gospodarstw domowych. Sytuacja pogodowa wciąż jest niestabilna.</p>
            <h3>Najpoważniejsze uszkodzenia</h3>
            <p>Około godziny 20:30 wiatr całkowicie zerwał poszycie z budynku gospodarczego pod Firlejem. Drewniane belki uszkodziły zaparkowany w pobliżu samochód oraz zablokowały drogę dojazdową do posesji.</p>
            <h2>Ostrzeżenia IMGW pozostają w mocy</h2>
            <p>Instytut Meteorologii i Gospodarki Wodnej przedłużył alerty drugiego stopnia dla wschodniej Polski. Prognozowane są opady gradu i porywy wiatru do 100 km/h.</p>
        ` 
    },
    7: { 
        title: "Inwestycje w Białej Podlaskiej. Powstanie nowy park miejski", 
        author: "Sebastian Podlaski", date: "09.06.2026, 16:40", category: "Biała Podlaska", 
        image: "images/inwestycje-BiałaPodlaska.jpg", 
        lead: "Mieszkańcy zyskają nową przestrzeń do rekreacji i odpoczynku. Projekt zakłada nasadzenie ponad trzystu nowych drzew.", 
        content: `
            <h2>Wielomilionowa inwestycja rusza z kopyta</h2>
            <p>Władze miasta podpisały wczoraj umowę z wykonawcą zielonej przestrzeni. W parku znajdą się m.in. fontanna posadzkowa, nowoczesna strefa dla seniora wyposażona w ławki i sprzęt do lekkich ćwiczeń, wybieg dla psów oraz gigantyczny, bezpieczny plac zabaw dla najmłodszych.</p>
            <h3>Etapy powstawania parku</h3>
            <p>Prace zostaną podzielone na trzy główne etapy. Pierwszy z nich, obejmujący wytyczenie alejek i budowę podziemnej infrastruktury oświetleniowej, ruszy już w przyszłym tygodniu.</p>
            <h2>Koniec z betonozą</h2>
            <p>Jak zapewniają projektanci, głównym założeniem architektonicznym było zminimalizowanie powierzchni nieprzepuszczalnych. Alejki zostaną wysypane kruszywem, a zamiast klasycznego asfaltu zastosowana zostanie specjalna, ekologiczna żywica.</p>
            <h4>Wybór gatunków drzew</h4>
            <p>Nasadzenia będą dopasowane do lokalnego klimatu. Dominować będą dęby, klony oraz lipy, które z czasem stworzą gęstą barierę dla miejskiego hałasu i smogu.</p>
        ` 
    }
};

//ppamięć przeglądarki
const defaultComments = {
    1: [
        { id: 101, author: "Kierowca LUB", text: "To będzie absolutny dramat na skrzyżowaniu!", upvotes: 12, downvotes: 2 },
        { id: 102, author: "Mieszkanka", text: "Dobrze, że w końcu to robią. Stan drogi był krytyczny.", upvotes: 35, downvotes: 1 }
    ],
    2: [], 3: [], 4: [], 5: [], 6: [], 7: []
};

let dynamicComments = JSON.parse(localStorage.getItem('dw_komentarze')) || defaultComments;

//podstrony statyczne
const staticPagesContent = {
    "Redakcja": "<h2>Redakcja Dziennika Wschodniego</h2><p><strong>Lublin:</strong> Tomasz Kowalski<br><strong>ALARM24:</strong> Anna Nowak, Kamil Nałęcz<br><strong>Zamość:</strong> Janusz Roztocki<br><strong>Chełm:</strong> Marta Chełmska<br><strong>Biała Podlaska:</strong> Sebastian Podlaski</p>",
    "Reklama": "<h2>Dział Reklamy</h2><p>Jan Kowalski - Dyrektor ds. Reklamy<br>Email: reklama@dziennikwschodni.pl<br>Tel: +48 123 456 789</p>",
    "Marketing": "<h2>Dział Marketingu</h2><p>Piotr Nowak - Kierownik Marketingu<br>Email: marketing@dziennikwschodni.pl</p>",
    "Dystrybucja": "<h2>Dystrybucja</h2><p>Michał Wójcik - Specjalista ds. Dystrybucji<br>Email: dystrybucja@dziennikwschodni.pl</p>",
    "Wniosek o patronat medialny": `
        <h2>Patronat Medialny Dziennika Wschodniego</h2>
        <p>Dziennik Wschodni aktywnie wspiera wartościowe inicjatywy kulturalne, sportowe, społeczne i biznesowe na terenie całej Lubelszczyzny. W ramach współpracy oferujemy kompleksowe i profesjonalne wsparcie promocyjne:</p>
        <ul style="margin: 15px 0 15px 30px; line-height: 1.6;">
            <li><strong>Zajawka wydarzenia (Przed):</strong> Publikacja zapowiedzi i szczegółowych informacji o nadchodzącym wydarzeniu na łamach naszego portalu oraz w mediach społecznościowych, aby dotrzeć do jak największej liczby odbiorców.</li>
            <li><strong>Relacja po wydarzeniu (Po):</strong> Profesjonalne podsumowanie, fotorelację lub artykuł relacjonujący przebieg wydarzenia po jego zakończeniu.</li>
        </ul>
        <p><strong>Ważny termin:</strong> Wniosek o patronat medialny wraz z załącznikami należy złożyć na minimum 30 dni przed planowaną datą rozpoczęcia wydarzenia.</p>
        <div style="margin-top: 25px; display: flex; gap: 15px; flex-wrap: wrap;">
            <a href="formularz-patronat.pdf" download class="btn-download" style="background-color: var(--main-color); text-transform: uppercase; font-size: 13px; padding: 12px 20px; color: white; font-weight: bold; border-radius: 3px;">Pobierz formularz (PDF)</a>
            <a href="images/dziennikwschodnipl.svg" download class="btn-download" style="background-color: var(--secondary-color); text-transform: uppercase; font-size: 13px; padding: 12px 20px; color: white; font-weight: bold; border-radius: 3px;">Pobierz logotyp (SVG)</a>
        </div>
    `,
    "O gazecie": `
        <h2>O gazecie - Dziennik Wschodni</h2>
        <p>Dziennik Wschodni to lider na rynku mediów regionalnych wschodniej Polski, cieszący się ogromnym zaufaniem czytelników od dziesięcioleci. Nasza historia łączy tradycyjne rzemiosło dziennikarskie z nowoczesnymi technologiami cyfrowymi:</p>
        <ul style="margin: 15px 0 15px 30px; line-height: 1.6;">
            <li><strong>30 lat na rynku prasowym:</strong> Od trzech dekad dostarczamy rzetelne, obiektywne i najważniejsze informacje z regionu w formie tradycyjnego wydania papierowego.</li>
            <li><strong>25 lat online:</strong> Jesteśmy jednym z pionierów polskiego internetu regionalnego. Nasz portal nieprzerwanie od ćwierć wieku dostarcza newsy przez 24 godziny na dobę.</li>
            <li><strong>Zasięg wydania papierowego:</strong> Nasza gazeta dociera do najdalszych zakątków całej Lubelszczyzny, będąc stałym elementem porannej prasy mieszkańców województwa lubelskiego.</li>
            <li><strong>Zasięg online:</strong> Nieograniczony. Docieramy do czytelników z całej Polski oraz Polonii na całym świecie, generując miliony odsłon każdego miesiąca.</li>
        </ul>
        <p>Dziękujemy, że jesteście z nami od tylu lat!</p>
    `,
    "Jedynki": "<h2>Ostatnie Jedynki Wydań</h2><img src='images/jedynkaDW12czerwca2026.png' alt='Jedynka 12 czerwca 2026' style='max-width: 300px; height: auto; margin: 10px;'>",
    "Polityka cookies": `
        <h2>Polityka cookies i RODO</h2>
        <p>Niniejsza Polityka dotyczy plików cookies i odnosi się do serwisu internetowego Dziennik Wschodni.</p>
        <h3>Czym są pliki cookies?</h3>
        <p>Pliki cookies (tzw. „ciasteczka”) stanowią dane informatyczne, w szczególności pliki tekstowe, które przechowywane sunt w urządzeniu końcowym Użytkownika Serwisu i przeznaczone są do korzystania ze stron internetowych Serwisu.</p>
        <h3>Zgodność z RODO</h3>
        <p>Zgodnie z Ogólnym Rozporządzeniem o Ochronie Danych (RODO), dbamy o bezpieczeństwo Twoich danych osobowych. Dane zbierane za pomocą plików cookies są przetwarzane wyłącznie w celu optymalizacji korzystania z serwisu, prowadzenia anonimowych statystyk oraz wyświetlania spersonalizowanych reklam. Użytkownik ma prawo w każdej chwili zmienić ustawienia dotyczące cookies w swojej przeglądarce lub całkowicie je zablokować.</p>
    `
};

let currentArticleId = null;

const homeView = document.getElementById('home-view');
const articleView = document.getElementById('article-view');
const pageView = document.getElementById('page-view');
const navLinks = document.querySelector('.nav-links');

//routing, pamięć sesji
window.addEventListener('DOMContentLoaded', () => {
    const savedView = sessionStorage.getItem('dw_current_view');
    const savedArticle = sessionStorage.getItem('dw_current_article_id');

    if (savedView === 'article' && savedArticle) {
        openArticle(savedArticle);
    } else if (savedView === 'page') {
        const savedPageName = sessionStorage.getItem('dw_current_page_name');
        openStaticPage(savedPageName);
    } else {
        showHomeView();
    }
});

function showHomeView() {
    sessionStorage.setItem('dw_current_view', 'home');
    navLinks.classList.remove('mobile-open');
    articleView.classList.add('hidden');
    pageView.classList.add('hidden');
    homeView.classList.remove('hidden');
    window.scrollTo(0, 0);
}

document.querySelectorAll('.btn-back').forEach(btn => btn.addEventListener('click', showHomeView));
document.getElementById('back-to-home-logo').addEventListener('click', (e) => { e.preventDefault(); showHomeView(); });

document.addEventListener('click', function(e) {
    const card = e.target.closest('.news-card, .most-read-item');
    if (card) {
        if (e.target.tagName === 'BUTTON' || e.target.closest('form') || e.target.tagName === 'A') return;
        const id = card.getAttribute('data-id');
        if (id && articlesContent[id]) openArticle(id);
    }
});

document.querySelectorAll('.route-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        navLinks.classList.remove('mobile-open');
        const pageName = this.textContent.trim();
        openStaticPage(pageName);
    });
});

const regHeader = document.querySelector('.regional-header-link');
if (regHeader) {
    regHeader.addEventListener('click', () => openStaticPage('Wiadomości regionalne'));
}
const alarmHeader = document.querySelector('.alarm-header-link');
if (alarmHeader) {
    alarmHeader.addEventListener('click', () => openStaticPage('ALARM24'));
}

function openStaticPage(name) {
    sessionStorage.setItem('dw_current_view', 'page');
    sessionStorage.setItem('dw_current_page_name', name);
    
    homeView.classList.add('hidden');
    articleView.classList.add('hidden');
    pageView.classList.remove('hidden');
    window.scrollTo(0, 0);

    const container = document.getElementById('dynamic-page-content');
    
    if(staticPagesContent[name]) {
        container.innerHTML = staticPagesContent[name];
        return;
    } 
    
    const matchingArticles = [];
    for (const [id, article] of Object.entries(articlesContent)) {
        if (name === 'Wiadomości regionalne') {
            if (article.category !== 'ALARM24') {
                matchingArticles.push({ id, ...article });
            }
        } else if (name === 'ALARM24') {
            if (article.category === 'ALARM24') {
                matchingArticles.push({ id, ...article });
            }
        } else if (article.category.toLowerCase() === name.toLowerCase()) {
            matchingArticles.push({ id, ...article });
        }
    }

    if (matchingArticles.length > 0) {
        let gridHTML = `<h2>Kategoria: ${name}</h2><div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 25px;">`;
        
        matchingArticles.forEach(art => {
            gridHTML += `
                <article class="news-card minor-card" data-id="${art.id}">
                    <img src="${art.image}" alt="${art.title}">
                    <div class="news-card-body">
                        <span class="news-card-category">${art.category}</span>
                        <h4 class="news-card-title" style="font-size:16px;">${art.title}</h4>
                    </div>
                </article>
            `;
        });
        
        gridHTML += `</div>`;
        container.innerHTML = gridHTML;
    } else {
        container.innerHTML = `
            <h2>Kategoria: ${name}</h2>
            <p>TUTAJ: lista artykułów z kategorii <strong>${name.toUpperCase()}</strong>. Sekcja w budowie.</p>
        `;
    }
}

//artykuły, komentarze CRUD
function openArticle(id) {
    currentArticleId = id;
    sessionStorage.setItem('dw_current_view', 'article');
    sessionStorage.setItem('dw_current_article_id', id);
    
    const data = articlesContent[id];
    
    homeView.classList.add('hidden');
    pageView.classList.add('hidden');
    articleView.classList.remove('hidden');
    window.scrollTo(0, 0);

    const contentContainer = document.getElementById('single-article-content');
    
    contentContainer.innerHTML = `
        <article class="full-article">
            <a href="#" class="route-link news-card-category category-kicker-link" style="display:inline-block; margin-bottom:10px; font-size:14px; font-weight:bold; text-decoration:underline;">${data.category}</a>
            <h1>${data.title}</h1>
            <div class="article-meta">Autor: <strong>${data.author}</strong> | Opublikowano: ${data.date}</div>
            <p class="news-card-lead">${data.lead}</p>
            <img src="${data.image}" alt="${data.title}" class="article-image">
            <div class="article-text-body">${data.content}</div>
        </article>

        <section class="comments-section">
            <h3 style="border-bottom: 2px solid var(--main-color); padding-bottom: 5px; margin-bottom: 15px;">Komentarze (<span id="comment-count">0</span>)</h3>
            <div id="comments-list-container"></div>
            
            <div class="widget-box" style="margin-top: 20px;">
                <h4 style="margin-bottom: 15px;">Dodaj komentarz</h4>
                <form id="comment-form">
                    <input type="text" id="c-author" required placeholder="Pseudonim">
                    <input type="email" id="c-email" required placeholder="twójmail@domena.pl (tylko do moderacji)">
                    <textarea id="c-text" rows="3" required placeholder="Treść komentarza..."></textarea>
                    <div class="checkbox-container">
                        <input type="checkbox" id="c-agree" required>
                        <label for="c-agree" class="label-inline">Akceptuję regulamin i moderację komentarzy (Zgoda wymagana).</label>
                    </div>
                    <button type="submit">Dodaj komentarz</button>
                </form>
            </div>
        </section>
    `;

    const kickerLink = contentContainer.querySelector('.category-kicker-link');
    if(kickerLink) {
        kickerLink.addEventListener('click', function(e) {
            e.preventDefault();
            openStaticPage(this.textContent.trim());
        });
    }

    renderComments();

    //CREATE, nowy komentarz
    document.getElementById('comment-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const newComment = {
            id: Date.now(), 
            author: document.getElementById('c-author').value,
            text: document.getElementById('c-text').value,
            upvotes: 0, 
            downvotes: 0
        };
        dynamicComments[currentArticleId].push(newComment);
        localStorage.setItem('dw_komentarze', JSON.stringify(dynamicComments));
        renderComments();
        this.reset();
    });
}

//READ, widok komentarzy
function renderComments() {
    const container = document.getElementById('comments-list-container');
    const list = dynamicComments[currentArticleId] || [];
    
    document.getElementById('comment-count').textContent = list.length;
    container.innerHTML = '';

    if(list.length === 0) {
        container.innerHTML = '<p style="font-size: 14px; color: var(--secondary-color); padding: 10px 0;">Brak komentarzy. Bądź pierwszy!</p>';
        return;
    }

    list.forEach(comment => {
        const div = document.createElement('div');
        div.className = 'comment-item';
        div.id = `comment-${comment.id}`;
        
        div.innerHTML = `
            <div class="comment-author">${comment.author}</div>
            <div class="comment-text" id="text-${comment.id}">${comment.text}</div>
            <div class="comment-actions" id="actions-${comment.id}">
                <button onclick="voteComment(${comment.id}, 'up')">👍 ${comment.upvotes || 0}</button>
                <button onclick="voteComment(${comment.id}, 'down')">👎 ${comment.downvotes || 0}</button>
                <button class="btn-report" style="color: var(--secondary-color) !important; margin-left: auto;" onclick="editComment(${comment.id})">✏️ Edytuj</button>
                <button class="btn-report" onclick="deleteComment(${comment.id})">🗑️ Usuń</button>
            </div>
        `;
        container.appendChild(div);
    });
}

//Like, Dislike
window.voteComment = function(commentId, type) {
    const list = dynamicComments[currentArticleId];
    if (!list) return; 
    
    const comment = list.find(c => c.id === commentId);
    if (comment) {
        if (type === 'up') comment.upvotes = (comment.upvotes || 0) + 1;
        if (type === 'down') comment.downvotes = (comment.downvotes || 0) + 1;
        localStorage.setItem('dw_komentarze', JSON.stringify(dynamicComments));
        renderComments();
    }
};

//DELETE, usuwanie kom.
window.deleteComment = function(commentId) {
    if(confirm('Czy na pewno chcesz usunąć ten komentarz?')) {
        let list = dynamicComments[currentArticleId];
        dynamicComments[currentArticleId] = list.filter(c => c.id !== commentId);
        localStorage.setItem('dw_komentarze', JSON.stringify(dynamicComments));
        renderComments();
    }
};

//UPDATE, edycja kom.
window.editComment = function(commentId) {
    const list = dynamicComments[currentArticleId];
    const comment = list.find(c => c.id === commentId);
    if (!comment) return;

    const textDiv = document.getElementById(`text-${commentId}`);
    const actionsDiv = document.getElementById(`actions-${commentId}`);
    
    textDiv.innerHTML = `
        <textarea id="edit-input-${commentId}" style="width: 100%; margin-top: 10px; border: 1px solid var(--border-color); border-radius: 4px; padding: 10px; font-family: inherit; font-size: 14px;">${comment.text}</textarea>
    `;
    
    actionsDiv.innerHTML = `
        <button style="background: var(--main-color); color: white; border-radius: 3px; padding: 5px 10px;" onclick="saveEdit(${commentId})">💾 Zapisz zmiany</button>
        <button onclick="renderComments()">Anuluj</button>
    `;
};

//zapisanie kom. UPDATE
window.saveEdit = function(commentId) {
    const list = dynamicComments[currentArticleId];
    const comment = list.find(c => c.id === commentId);
    if (!comment) return;

    const newText = document.getElementById(`edit-input-${commentId}`).value;
    
    if(newText.trim() === '') {
        alert('Komentarz nie może być pusty!');
        return;
    }

    comment.text = newText;
    localStorage.setItem('dw_komentarze', JSON.stringify(dynamicComments));
    renderComments();
};

//INTERFEJS: motyw, menu, moduł logowania
const btnTheme = document.getElementById('btn-theme');
const iconSun = document.getElementById('icon-sun');
const iconMoon = document.getElementById('icon-moon');

const currentTheme = localStorage.getItem('dw_theme');
if (currentTheme === 'dark') {
    document.body.classList.add('dark-theme');
    iconSun.classList.add('hidden');
    iconMoon.classList.remove('hidden');
}

btnTheme.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    if(document.body.classList.contains('dark-theme')) {
        localStorage.setItem('dw_theme', 'dark');
        iconSun.classList.add('hidden'); iconMoon.classList.remove('hidden');
    } else {
        localStorage.setItem('dw_theme', 'light');
        iconSun.classList.remove('hidden'); iconMoon.classList.add('hidden');
    }
});

document.querySelector('.hamburger-menu').addEventListener('click', () => {
    navLinks.classList.toggle('mobile-open');
});

const modal = document.getElementById('login-modal');
const btnOpenLogin = document.getElementById('btn-login-open');
const btnCloseModal = document.querySelector('.close-modal');
const tabLogin = document.getElementById('tab-login');
const tabRegister = document.getElementById('tab-register');
const formLogin = document.getElementById('form-login');
const formRegister = document.getElementById('form-register');

btnOpenLogin.addEventListener('click', () => modal.classList.remove('hidden'));
btnCloseModal.addEventListener('click', () => modal.classList.add('hidden'));
window.addEventListener('click', (e) => { if(e.target === modal) modal.classList.add('hidden'); });

tabLogin.addEventListener('click', () => {
    tabLogin.classList.add('active'); tabRegister.classList.remove('active');
    formLogin.classList.remove('hidden'); formRegister.classList.add('hidden');
});

tabRegister.addEventListener('click', () => {
    tabRegister.classList.add('active'); tabLogin.classList.remove('active');
    formRegister.classList.remove('hidden'); formLogin.classList.add('hidden');
});

const forgotPwdBtn = document.getElementById('btn-forgot-password');
if (forgotPwdBtn) {
    forgotPwdBtn.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Link do zresetowania hasła został wysłany na Twój adres e-mail!');
    });
}

//widgety, formularze
const handleNewsletterSubmit = (e) => { e.preventDefault(); alert('Zapisano do newslettera!'); e.target.reset(); };
const handleAlarmSubmit = (e) => { e.preventDefault(); alert('ALARM24 wysłany!'); e.target.reset(); };

const homeNewsletter = document.getElementById('newsletter-form');
const homeAlarm = document.getElementById('alarm-form');
if (homeNewsletter) homeNewsletter.addEventListener('submit', handleNewsletterSubmit);
if (homeAlarm) homeAlarm.addEventListener('submit', handleAlarmSubmit);

const articleNewsletter = document.getElementById('newsletter-form-article');
const articleAlarm = document.getElementById('alarm-form-article');
if (articleNewsletter) articleNewsletter.addEventListener('submit', handleNewsletterSubmit);
if (articleAlarm) articleAlarm.addEventListener('submit', handleAlarmSubmit);

document.getElementById('form-login').addEventListener('submit', (e) => { e.preventDefault(); alert('Zalogowano!'); modal.classList.add('hidden'); });
document.getElementById('form-register').addEventListener('submit', (e) => { e.preventDefault(); alert('Zarejestrowano!'); modal.classList.add('hidden'); });
