// 작품 페이지: work.html?category=상위분류&tab=하위분류&id=작품번호

function renderWork(work) {

    document.title = `${work.title} - ${SITE_TITLE}`;

    document.querySelector("#title").textContent = work.title;
    document.querySelector("#date").textContent = work.date;
    document.querySelector("#pages").append(
        ...getPageImages(work).map((fileName, index) => createImage(fileName, "60%", index))
    );

    document.querySelector("#work").hidden = false;
}


async function initWorkPage() {

    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");
    const tab = params.get("tab");
    const id = Number(params.get("id"));

    if (!Object.hasOwn(CATEGORIES, category)) {
        renderMessage("作品が見つかりません。");
        return;
    }

    renderTabs(category);

    const works = await loadWorks();
    const work = works.find((item) =>
        item.category === category && item.tab === tab && item.id === id
    );

    if (!work) {
        renderMessage("作品が見つかりません。");
        return;
    }

    renderWork(work);
}


initWorkPage().catch(renderLoadError);
