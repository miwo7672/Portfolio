// 목록(list.html)과 작품(work.html) 페이지가 함께 쓰는 공통 코드

const SITE_TITLE = "Miwo`s PortFolio";

// 페이지를 열자마자 불러올 이미지 수
const EAGER_IMAGE_COUNT = 4;

// 상위 분류별 탭 메뉴. 탭 순서와 목록의 한 줄당 작품 수를 정한다.
const CATEGORIES = {
    cartoon: {
        label: "Cartoon",
        columns: 3,
        tabs: {
            story: "マンガ（ストーリー）",
            short: "マンガ（ショート）",
            etc: "ネーム"
        }
    },

    illust: {
        label: "Illust",
        columns: 2,
        tabs: {
            illust: "イラスト",
            etc: "etc."
        }
    }
};


// 작품 데이터(JSON) 불러오기. 갱신한 내용이 바로 보이도록 매번 변경 여부를 확인한다.
async function loadWorks() {

    const response = await fetch("data/works.json", { cache: "no-cache" });

    if (!response.ok) {
        throw new Error(`works.json: HTTP ${response.status}`);
    }

    return response.json();
}


// 작품 본문에 표시할 이미지 파일명 목록
function getPageImages(work) {

    // 페이지 번호가 없으면 표지 이미지 한 장이 곧 작품이다.
    if (work.startPage === null || work.endPage === null) {
        return [work.cover];
    }

    const images = [];

    for (let page = work.startPage; page <= work.endPage; page++) {
        images.push(`${work.category}_${work.tab}_${work.id}_page${page}.jpg`);
    }

    return images;
}


function getListUrl(category, tab) {
    return `list.html?${new URLSearchParams({ category, tab })}`;
}


function getWorkUrl(work) {
    return `work.html?${new URLSearchParams({
        category: work.category,
        tab: work.tab,
        id: work.id
    })}`;
}


// index: 화면에 놓이는 순서. 처음 보이는 이미지는 바로, 나머지는 가까워질 때 불러온다.
function createImage(fileName, width, index) {

    const image = document.createElement("img");

    // loading은 src보다 먼저 지정해야 적용된다.
    image.loading = index < EAGER_IMAGE_COUNT ? "eager" : "lazy";
    image.className = "work-image";
    image.src = `images/${fileName}`;
    image.setAttribute("width", width);

    return image;
}


// 상위 분류에 속한 탭 메뉴 그리기
function renderTabs(category) {

    const tabs = Object.entries(CATEGORIES[category].tabs);

    const cells = tabs.map(([tab, label]) => {

        const cell = document.createElement("th");
        const link = document.createElement("a");

        cell.className = `submenu-${category}`;
        cell.setAttribute("width", `${Math.floor(100 / tabs.length)}%`);

        link.href = getListUrl(category, tab);
        link.textContent = label;

        cell.append(link);

        return cell;
    });

    document.querySelector("#tabs").append(...cells);
}


function renderMessage(message) {

    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 3;
    cell.className = "message";
    cell.textContent = message;

    row.append(cell);
    document.querySelector("#content").replaceChildren(row);
}


function renderLoadError(error) {
    console.error(error);
    renderMessage("作品データを読み込めませんでした。");
}
