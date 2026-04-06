// Dữ liệu giả lập (Mock Data) - TOP 40 PHIM HOT NHẤT, ĐÁNH GIÁ CAO NHẤT HIỆN NAY
const moviesData = [
    // --- Bom tấn Viễn tưởng, Hành động, Phiêu lưu ---
    { id: 1, title: "Dune: Part Two", year: 2024, genres: ["Viễn tưởng", "Phiêu lưu", "Hành động"], director: "Denis Villeneuve", actors: "Timothée Chalamet, Zendaya", description: "Paul Atreides tiếp tục hành trình trả thù những kẻ đã hủy hoại gia đình mình, đồng thời đối mặt với lựa chọn giữa tình yêu và định mệnh của vũ trụ.", poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2TGbiROox.jpg" },
    { id: 2, title: "Furiosa: A Mad Max Saga", year: 2024, genres: ["Hành động", "Phiêu lưu", "Viễn tưởng"], director: "George Miller", actors: "Anya Taylor-Joy, Chris Hemsworth", description: "Câu chuyện nguồn gốc của chiến binh dũng mãnh Furiosa trước khi cô hợp tác với Mad Max.", poster: "https://image.tmdb.org/t/p/w500/iADOJ8Zymht2JPMoy3R7xceZprc.jpg" },
    { id: 3, title: "Deadpool & Wolverine", year: 2024, genres: ["Hành động", "Hài hước", "Viễn tưởng"], director: "Shawn Levy", actors: "Ryan Reynolds, Hugh Jackman", description: "Deadpool hợp tác cùng Wolverine trong một nhiệm vụ thay đổi lịch sử của Vũ trụ Điện ảnh Marvel.", poster: "https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg" },
    { id: 4, title: "Avatar: Fire and Ash", year: 2025, genres: ["Viễn tưởng", "Phiêu lưu", "Kỳ ảo"], director: "James Cameron", actors: "Sam Worthington, Zoe Saldaña", description: "Jake Sully và Neytiri đối mặt với Tộc Tro Tàn - một bộ tộc Na'vi hung hãn tôn thờ lửa.", poster: "https://image.tmdb.org/t/p/w500/t6HIqrNDIGGLtnoKwTDZ0b0n3G7.jpg" },
    { id: 5, title: "Godzilla Minus One", year: 2023, genres: ["Hành động", "Viễn tưởng", "Giật gân"], director: "Takashi Yamazaki", actors: "Ryunosuke Kamiki, Minami Hamabe", description: "Nhật Bản thời hậu chiến, đang ở mức số không, bị tấn công bởi một con quái vật đột biến khổng lồ.", poster: "https://image.tmdb.org/t/p/w500/hkxxMIGaiCTmrEArK7J56JTKUlB.jpg" },
    { id: 6, title: "Kingdom of the Planet of the Apes", year: 2024, genres: ["Hành động", "Viễn tưởng", "Phiêu lưu"], director: "Wes Ball", actors: "Owen Teague, Freya Allan", description: "Nhiều thế hệ sau triều đại của Caesar, loài vượn là giống loài thống trị, trong khi con người bị đẩy vào bóng tối.", poster: "https://image.tmdb.org/t/p/w500/gKkl37BQuKTanygYQG1pyYgLVgf.jpg" },
    { id: 7, title: "Gladiator II", year: 2024, genres: ["Hành động", "Phiêu lưu", "Lịch sử"], director: "Ridley Scott", actors: "Paul Mescal, Pedro Pascal", description: "Nhiều năm sau cái chết của Maximus, Lucius nay đã trưởng thành và phải bước vào đấu trường đẫm máu.", poster: "https://image.tmdb.org/t/p/w500/2cxhvwyEw15Aydr09v35nN1yLqW.jpg" },
    { id: 8, title: "Civil War", year: 2024, genres: ["Hành động", "Giật gân", "Kịch tính"], director: "Alex Garland", actors: "Kirsten Dunst, Wagner Moura", description: "Một nhóm nhà báo chạy đua với thời gian để đến Washington D.C. trước khi quân nổi dậy chiếm thủ đô.", poster: "https://image.tmdb.org/t/p/w500/sh7Rg8Er3tFcN9BpKIPOMvALgZd.jpg" },

    // --- Kịch tính, Lịch sử, Tội phạm ---
    { id: 9, title: "Oppenheimer", year: 2023, genres: ["Lịch sử", "Kịch tính", "Tiểu sử"], director: "Christopher Nolan", actors: "Cillian Murphy, Robert Downey Jr.", description: "Cuộc đời của J. Robert Oppenheimer và quá trình chế tạo quả bom nguyên tử đầu tiên.", poster: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg" },
    { id: 10, title: "Killers of the Flower Moon", year: 2023, genres: ["Tội phạm", "Kịch tính", "Lịch sử"], director: "Martin Scorsese", actors: "Leonardo DiCaprio, Lily Gladstone", description: "Cuộc điều tra về những vụ giết người hàng loạt nhắm vào người da đỏ Osage giàu có ở Oklahoma những năm 1920.", poster: "https://image.tmdb.org/t/p/w500/dB6Krk806zeie0gOQf1SgR7I6q3.jpg" },
    { id: 11, title: "Anatomy of a Fall", year: 2023, genres: ["Bí ẩn", "Giật gân", "Kịch tính"], director: "Justine Triet", actors: "Sandra Hüller, Swann Arlaud", description: "Một nhà văn nữ bị tình nghi giết chồng mình, và phiên tòa trở thành cuộc giải phẫu mối quan hệ của họ.", poster: "https://image.tmdb.org/t/p/w500/kQs6keheMwCxJxrzV83VUwFtHkB.jpg" },
    { id: 12, title: "Past Lives", year: 2023, genres: ["Tình cảm", "Kịch tính"], director: "Celine Song", actors: "Greta Lee, Teo Yoo", description: "Hai người bạn thanh mai trúc mã đoàn tụ sau hai thập kỷ cách biệt, đối mặt với những lựa chọn định mệnh.", poster: "https://image.tmdb.org/t/p/w500/k3waqVXSnvCZWfJYNtdamTgTtTA.jpg" },
    { id: 13, title: "Challengers", year: 2024, genres: ["Tình cảm", "Kịch tính", "Thể thao"], director: "Luca Guadagnino", actors: "Zendaya, Josh O'Connor", description: "Mối tình tay ba phức tạp giữa một huấn luyện viên quần vợt và hai cựu vô địch.", poster: "https://image.tmdb.org/t/p/w500/H6vke7zGk8mN1hL9D30R2RkM2a.jpg" },
    { id: 14, title: "The Substance", year: 2024, genres: ["Kinh dị", "Kịch tính", "Viễn tưởng"], director: "Coralie Fargeat", actors: "Demi Moore, Margaret Qualley", description: "Một loại thuốc y tế chợ đen cho phép người dùng tạo ra một phiên bản trẻ hơn, hoàn hảo hơn của chính mình.", poster: "https://image.tmdb.org/t/p/w500/lqoMzCcZYEFK729d6qzt349fB4o.jpg" },

    // --- Hoạt hình, Gia đình ---
    { id: 15, title: "Inside Out 2", year: 2024, genres: ["Hoạt hình", "Gia đình", "Hài hước"], director: "Kelsey Mann", actors: "Amy Poehler, Maya Hawke", description: "Trụ sở tâm trí của Riley đang tuổi dậy thì bị xáo trộn bởi sự xuất hiện của những cảm xúc mới: Lo Âu, Ganh Tị, Xấu Hổ.", poster: "https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg" },
    { id: 16, title: "Spider-Man: Across the Spider-Verse", year: 2023, genres: ["Hoạt hình", "Hành động", "Phiêu lưu"], director: "Joaquim Dos Santos", actors: "Shameik Moore, Hailee Steinfeld", description: "Miles Morales phiêu lưu xuyên Đa vũ trụ và đụng độ với một nhóm Người Nhện chịu trách nhiệm bảo vệ nó.", poster: "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg" },
    { id: 17, title: "The Wild Robot", year: 2024, genres: ["Hoạt hình", "Phiêu lưu", "Gia đình"], director: "Chris Sanders", actors: "Lupita Nyong'o, Pedro Pascal", description: "Một robot lạc trên hoang đảo phải học cách thích nghi với môi trường khắc nghiệt và kết thân với động vật.", poster: "https://image.tmdb.org/t/p/w500/wTnV3PCVW5O92JMrFvvrRcV39RU.jpg" },
    { id: 18, title: "The Boy and the Heron", year: 2023, genres: ["Hoạt hình", "Kỳ ảo", "Phiêu lưu"], director: "Hayao Miyazaki", actors: "Soma Santoki, Masaki Suda", description: "Một cậu bé khám phá một thế giới kỳ diệu được chia sẻ giữa người sống và kẻ chết.", poster: "https://image.tmdb.org/t/p/w500/jDQPkgzerGophKylRsZBJcQk36T.jpg" },
    { id: 19, title: "Zootopia 2", year: 2025, genres: ["Hoạt hình", "Hài hước", "Gia đình"], director: "Jared Bush", actors: "Ginnifer Goodwin, Jason Bateman", description: "Judy Hopps và Nick Wilde trở lại với những vụ án mới tại thành phố động vật Zootopia.", poster: "https://image.tmdb.org/t/p/w500/gOebHPEb844VIfI6v5681T0V6q3.jpg" },
    { id: 20, title: "Moana 2", year: 2024, genres: ["Hoạt hình", "Phiêu lưu", "Gia đình"], director: "David Derrick Jr.", actors: "Auli'i Cravalho, Dwayne Johnson", description: "Sau khi nhận được lời gọi từ tổ tiên, Moana hành trình đến vùng biển nguy hiểm ở Châu Đại Dương.", poster: "https://image.tmdb.org/t/p/w500/yh64qw9mgSmvT52RsoHtzV4yQAA.jpg" },

    // --- Hài hước, Tình cảm ---
    { id: 21, title: "Barbie", year: 2023, genres: ["Hài hước", "Kỳ ảo", "Phiêu lưu"], director: "Greta Gerwig", actors: "Margot Robbie, Ryan Gosling", description: "Barbie và Ken rời khỏi thế giới búp bê hoàn hảo để khám phá thế giới thực đầy màu sắc và phức tạp.", poster: "https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg" },
    { id: 22, title: "Anyone But You", year: 2023, genres: ["Tình cảm", "Hài hước"], director: "Will Gluck", actors: "Sydney Sweeney, Glen Powell", description: "Hai kẻ ghét nhau cay đắng phải giả vờ là một cặp đôi hoàn hảo khi tham dự một đám cưới ở Úc.", poster: "https://image.tmdb.org/t/p/w500/yRt7MGBElOIDEMQRTYiXyvNAnV1.jpg" },
    { id: 23, title: "Poor Things", year: 2023, genres: ["Hài hước", "Kỳ ảo", "Kịch tính"], director: "Yorgos Lanthimos", actors: "Emma Stone, Mark Ruffalo", description: "Câu chuyện đáng kinh ngạc về quá trình tiến hóa kỳ diệu của Bella Baxter, một phụ nữ trẻ được hồi sinh.", poster: "https://image.tmdb.org/t/p/w500/kCGlIMHnOm8PhbO3dx5rEBWk2tJ.jpg" },
    { id: 24, title: "The Fall Guy", year: 2024, genres: ["Hành động", "Hài hước", "Tình cảm"], director: "David Leitch", actors: "Ryan Gosling, Emily Blunt", description: "Một diễn viên đóng thế bị lôi kéo vào một âm mưu tội phạm ngoài đời thực trong khi tìm cách giành lại tình yêu.", poster: "https://image.tmdb.org/t/p/w500/tSz1qsmSJon0rqjHBxXZzDoV6Kj.jpg" },

    // --- Kinh dị, Giật gân, Bí ẩn ---
    { id: 25, title: "Longlegs", year: 2024, genres: ["Kinh dị", "Bí ẩn", "Giật gân"], director: "Osgood Perkins", actors: "Maika Monroe, Nicolas Cage", description: "Một đặc vụ FBI mới vào nghề được giao một vụ án giết người hàng loạt chưa được giải quyết liên quan đến các yếu tố huyền bí.", poster: "https://image.tmdb.org/t/p/w500/5hzlVk50nUdfwEio0zS4s4wU506.jpg" },
    { id: 26, title: "Alien: Romulus", year: 2024, genres: ["Kinh dị", "Viễn tưởng"], director: "Fede Álvarez", actors: "Cailee Spaeny, David Jonsson", description: "Một nhóm thanh niên đi săn tìm phế liệu chạm trán với dạng sống đáng sợ nhất vũ trụ tại một trạm không gian bỏ hoang.", poster: "https://image.tmdb.org/t/p/w500/b33nnKl1GSFbao4l3fZtoX0t2f6.jpg" },
    { id: 27, title: "A Quiet Place: Day One", year: 2024, genres: ["Kinh dị", "Viễn tưởng", "Giật gân"], director: "Michael Sarnoski", actors: "Lupita Nyong'o, Joseph Quinn", description: "Trải nghiệm ngày thế giới im lặng: Cuộc đấu tranh sinh tồn tại New York khi những sinh vật mù xâm lược Trái đất.", poster: "https://image.tmdb.org/t/p/w500/hU42CRk14JuPEdqbG3bL84Xy0pS.jpg" },
    { id: 28, title: "Nosferatu", year: 2024, genres: ["Kinh dị", "Kỳ ảo"], director: "Robert Eggers", actors: "Bill Skarsgård, Lily-Rose Depp", description: "Câu chuyện rùng rợn về nỗi ám ảnh giữa một thiếu nữ và một ma cà rồng đáng sợ phải lòng cô.", poster: "https://image.tmdb.org/t/p/w500/5qGIxdEO841C0eRXPriI5S41P6U.jpg" },
    { id: 29, title: "Talk to Me", year: 2023, genres: ["Kinh dị", "Giật gân"], director: "Danny Philippou", actors: "Sophie Wilde, Joe Bird", description: "Một nhóm bạn phát hiện ra cách gọi hồn bằng một bàn tay tẩm ướp bí ẩn, và mọi thứ vượt ra khỏi tầm kiểm soát.", poster: "https://image.tmdb.org/t/p/w500/r0LhZHEjB8jO9XW4e8BvK6X9eE1.jpg" },
    { id: 30, title: "Five Nights at Freddy's", year: 2023, genres: ["Kinh dị", "Bí ẩn"], director: "Emma Tammi", actors: "Josh Hutcherson, Piper Rubio", description: "Một nhân viên bảo vệ đêm kinh hoàng nhận ra các linh vật điện tử tại Freddy Fazbear's Pizza còn sống.", poster: "https://image.tmdb.org/t/p/w500/A4j8S6moOUX5F6yM4pA1fV4Y2Hh.jpg" },

    // --- Siêu anh hùng & Các bộ phim đình đám khác ---
    { id: 31, title: "Superman", year: 2025, genres: ["Hành động", "Viễn tưởng", "Phiêu lưu"], director: "James Gunn", actors: "David Corenswet, Rachel Brosnahan", description: "Câu chuyện khởi động lại vũ trụ DC, theo chân Clark Kent cân bằng di sản Krypton và cuộc sống con người.", poster: "https://image.tmdb.org/t/p/w500/1pQ0e008j7QW63Xf3Hh2D9XG8uT.jpg" },
    { id: 32, title: "The Fantastic Four: First Steps", year: 2025, genres: ["Hành động", "Viễn tưởng"], director: "Matt Shakman", actors: "Pedro Pascal, Vanessa Kirby", description: "Gia đình siêu anh hùng đầu tiên của Marvel chính thức gia nhập MCU với một diện mạo hoàn toàn mới.", poster: "https://image.tmdb.org/t/p/w500/uFw5kR0lP3x9Xp2M0qH6Z8M2jT0.jpg" },
    { id: 33, title: "Spider-Man: Beyond the Spider-Verse", year: 2025, genres: ["Hoạt hình", "Hành động", "Phiêu lưu"], director: "Joaquim Dos Santos", actors: "Shameik Moore, Hailee Steinfeld", description: "Chương kết thúc hoành tráng cho câu chuyện đa vũ trụ của Miles Morales và Gwen Stacy.", poster: "https://image.tmdb.org/t/p/w500/rS8fGGgsB5Y1qB0UjQ2N1wX7Q3u.jpg" },
    { id: 34, title: "John Wick: Chapter 4", year: 2023, genres: ["Hành động", "Tội phạm", "Giật gân"], director: "Chad Stahelski", actors: "Keanu Reeves, Donnie Yen", description: "John Wick khám phá ra con đường đánh bại The High Table, nhưng phải đối mặt với một kẻ thù mới nguy hiểm.", poster: "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg" },
    { id: 35, title: "Mission: Impossible - Dead Reckoning", year: 2023, genres: ["Hành động", "Phiêu lưu", "Giật gân"], director: "Christopher McQuarrie", actors: "Tom Cruise, Hayley Atwell", description: "Ethan Hunt và nhóm IMF theo dõi một loại vũ khí chết người có thể đe dọa toàn bộ nhân loại.", poster: "https://image.tmdb.org/t/p/w500/NNxYkU70HPurnNCSiCjYAmacwm.jpg" },
    { id: 36, title: "Twisters", year: 2024, genres: ["Hành động", "Phiêu lưu", "Giật gân"], director: "Lee Isaac Chung", actors: "Daisy Edgar-Jones, Glen Powell", description: "Những nhà nghiên cứu bão liều lĩnh mạng sống thử nghiệm một hệ thống cảnh báo thời tiết mới giữa lòng lốc xoáy.", poster: "https://image.tmdb.org/t/p/w500/pjnD08FlMAIXsfOLKQbbrO2K41x.jpg" },
    { id: 37, title: "The Batman Part II", year: 2026, genres: ["Hành động", "Tội phạm", "Bí ẩn"], director: "Matt Reeves", actors: "Robert Pattinson, Zoë Kravitz", description: "Hiệp sĩ Bóng đêm tiếp tục cuộc chiến chống tội phạm trong một Gotham ngập chìm trong tham nhũng và bí ẩn.", poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg" },
    { id: 38, title: "Mickey 17", year: 2025, genres: ["Viễn tưởng", "Kịch tính"], director: "Bong Joon Ho", actors: "Robert Pattinson, Steven Yeun", description: "Một nhân viên có thể hy sinh bản thân trong một nhiệm vụ chinh phục không gian, và cứ chết đi lại được nhân bản lại.", poster: "https://image.tmdb.org/t/p/w500/c9Q9fB1mZf91z5f8B3k5X5uQpT6.jpg" },
    { id: 39, title: "Society of the Snow", year: 2023, genres: ["Kịch tính", "Lịch sử", "Giật gân"], director: "J.A. Bayona", actors: "Enzo Vogrincic, Agustín Pardella", description: "Câu chuyện sống sót phi thường của đội bóng bầu dục bị rơi máy bay trên dãy Andes năm 1972.", poster: "https://image.tmdb.org/t/p/w500/2e853FDVSIso600RqAMunPxiZjq.jpg" },
    { id: 40, title: "Everything Everywhere All at Once", year: 2022, genres: ["Hành động", "Viễn tưởng", "Hài hước"], director: "Daniel Kwan, Daniel Scheinert", actors: "Michelle Yeoh, Ke Huy Quan", description: "Một phụ nữ nhập cư gốc Hoa bị cuốn vào cuộc phiêu lưu điên rồ xuyên đa vũ trụ để cứu thế giới.", poster: "https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg" }
];

// --- 1. BIẾN DOM ---
const movieGrid = document.getElementById('movie-grid');
const genresContainer = document.getElementById('genres-container');
const searchInput = document.getElementById('search-input');
const themeToggle = document.getElementById('checkbox');
const themeText = document.getElementById('theme-text');
const modal = document.getElementById('movie-modal');
const closeModal = document.getElementById('close-modal');
const modalBody = document.getElementById('modal-body');

// --- 2. HIỂN THỊ DỮ LIỆU & RENDER CHUNG ---
function renderMovies(movies) {
    movieGrid.innerHTML = '';
    if (movies.length === 0) {
        movieGrid.innerHTML = '<p>Không tìm thấy bộ phim nào phù hợp.</p>';
        return;
    }

    movies.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.dataset.id = movie.id; 
        
        card.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title} poster" loading="lazy">
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <p>${movie.year}</p>
            </div>
        `;
        
        card.addEventListener('click', () => openModal(movie));
        movieGrid.appendChild(card);
    });
}

function renderGenres() {
    const allGenres = new Set();
    moviesData.forEach(movie => {
        movie.genres.forEach(genre => allGenres.add(genre));
    });

    genresContainer.innerHTML = '';
    allGenres.forEach(genre => {
        const label = document.createElement('label');
        label.className = 'genre-item';
        label.innerHTML = `
            <input type="checkbox" class="genre-checkbox" value="${genre}">
            ${genre}
        `;
        genresContainer.appendChild(label);
    });

    const checkboxes = document.querySelectorAll('.genre-checkbox');
    checkboxes.forEach(cb => {
        cb.addEventListener('change', applyFilters);
    });
}

// --- 3. LOGIC TÌM KIẾM & LỌC ---
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}

function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const checkedCheckboxes = document.querySelectorAll('.genre-checkbox:checked');
    const selectedGenres = Array.from(checkedCheckboxes).map(cb => cb.value);

    const filteredMovies = moviesData.filter(movie => {
        const matchesSearch = movie.title.toLowerCase().includes(searchTerm);
        const matchesGenre = selectedGenres.length === 0 || 
                             selectedGenres.some(genre => movie.genres.includes(genre));
        return matchesSearch && matchesGenre;
    });

    renderMovies(filteredMovies);
}

searchInput.addEventListener('input', debounce(applyFilters, 400));

// --- 4. CỬA SỔ MODAL ---
function openModal(movie) {
    modalBody.innerHTML = `
        <div class="modal-body-content">
            <img src="${movie.poster}" alt="${movie.title}">
            <div>
                <h2>${movie.title} (${movie.year})</h2>
                <p><strong>Thể loại:</strong> ${movie.genres.join(', ')}</p>
                <br>
                <p><strong>Đạo diễn:</strong> ${movie.director}</p>
                <p><strong>Diễn viên:</strong> ${movie.actors}</p>
                <br>
                <p><strong>Nội dung:</strong> ${movie.description}</p>
            </div>
        </div>
    `;
    modal.classList.add('show');
}

closeModal.addEventListener('click', () => {
    modal.classList.remove('show');
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('show');
    }
});

// --- 5. CHẾ ĐỘ SÁNG/TỐI ---
function toggleTheme(e) {
    if (e.target.checked) {
        document.body.classList.add('dark-mode');
        themeText.innerText = 'Dark Mode';
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.remove('dark-mode');
        themeText.innerText = 'Light Mode';
        localStorage.setItem('theme', 'light');
    }
}

function loadTheme() {
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        themeToggle.checked = true;
        document.body.classList.add('dark-mode');
        themeText.innerText = 'Dark Mode';
    }
}

themeToggle.addEventListener('change', toggleTheme);

// --- 6. KHỞI TẠO ỨNG DỤNG ---
function init() {
    loadTheme();
    renderGenres();
    renderMovies(moviesData);
}

init();