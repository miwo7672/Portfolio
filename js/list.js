// 작품 목록 페이지: list.html?category=상위분류&tab=하위분류

function createListCell(work, index) {

    const cell = document.createElement("td");
    const link = document.createElement("a");
    const title = document.createElement("strong");

    title.textContent = work.title;

    link.href = getWorkUrl(work);
    link.append(createImage(work.cover, "40%", index), document.createElement("br"), title);

    cell.className = "work-item";
    cell.append(link);

    return cell;
}


function renderList(works, columns) {

    const cells = works.map(createListCell);
    const rows = [];

    for (let i = 0; i < cells.length; i += columns) {

        const row = document.createElement("tr");

        row.append(...cells.slice(i, i + columns));
        rows.push(row);
    }

    document.querySelector("#content").replaceChildren(...rows);
}


async function initListPage() {

    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");
    const tab = params.get("tab");

    if (!Object.hasOwn(CATEGORIES, category)) {
        renderMessage("ページが見つかりません。");
        return;
    }

    const { label, columns, tabs } = CATEGORIES[category];

    document.title = `${label} - ${SITE_TITLE}`;
    renderTabs(category);

    // 탭을 고르기 전에는 메뉴만 보여준다.
    if (tab === null) {
        renderMessage("");
        return;
    }

    if (!Object.hasOwn(tabs, tab)) {
        renderMessage("ページが見つかりません。");
        return;
    }

    const works = await loadWorks();

    // JSON에 적힌 순서가 곧 목록에 표시되는 순서다.
    renderList(works.filter((work) => work.category === category && work.tab === tab), columns);
}


initListPage().catch(renderLoadError);
