document.addEventListener('deviceready', onDeviceReady, false);

function onDeviceReady() {
    const fund = JSON.parse(localStorage.getItem('selectedFund'));

    if (!fund) {
        window.location.href = 'index.html';
        return;
    }

    document.getElementById('detail-title').textContent =
        fund.relational_id + ' : ' + fund.name;

    const table = document.getElementById('detail-table');
    const sortedRecord = fund.record.slice().sort((a, b) =>
        new Date(a.date) - new Date(b.date)
    );

    sortedRecord.forEach((rec) => {
        const tr = document.createElement('tr');

        const num = Number(rec.base_price);
        const formattedPrice = !isNaN(num) && rec.base_price !== ''
            ? num.toLocaleString()
            : rec.base_price;

        [rec.date, formattedPrice, rec.compare_front, rec.yearly_return].forEach((val) => {
            const td = document.createElement('td');
            td.textContent = val;
            tr.appendChild(td);
        });
        table.appendChild(tr);
    });

    document.getElementById('back-btn').addEventListener('click', () => {
        window.location.href = 'index.html';
    });
}
