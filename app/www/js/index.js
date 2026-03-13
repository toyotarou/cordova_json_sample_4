document.addEventListener('deviceready', onDeviceReady, false);

function onDeviceReady() {
    console.log('Running cordova-' + cordova.platformId + '@' + cordova.version);

    FundStore.fetchAll()
        .then((funds) => {
            console.log('funds:', funds);

            const sorted = funds.slice().sort((a, b) =>
                Number(a.relational_id) - Number(b.relational_id)
            );
            const list = document.getElementById('fund-list');
            sorted.forEach((fund) => {
                const li = document.createElement('li');
                li.textContent = fund.relational_id + ' : ' + fund.name;

                const sortedRecord = fund.record.slice().sort((a, b) =>
                    new Date(a.date) - new Date(b.date)
                );

                const months = [...new Set(sortedRecord.map((rec) => rec.date.slice(0, 7)))];

                const table = document.createElement('table');
                table.className = 'record-table';
                sortedRecord.forEach((rec) => {
                    const tr = document.createElement('tr');
                    tr.dataset.month = rec.date.slice(0, 7);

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

                const filterTable = (selectedMonth) => {
                    table.querySelectorAll('tr').forEach((tr) => {
                        if (selectedMonth === null || tr.dataset.month === selectedMonth) {
                            tr.style.display = '';
                        } else {
                            tr.style.display = 'none';
                        }
                    });
                };

                const avatarRow = document.createElement('div');
                avatarRow.className = 'avatar-row';
                months.forEach((ym) => {
                    const circle = document.createElement('div');
                    circle.className = 'circle-avatar';
                    circle.textContent = ym;
                    circle.addEventListener('click', () => {
                        const isSelected = circle.classList.contains('selected');
                        avatarRow.querySelectorAll('.circle-avatar').forEach((c) => c.classList.remove('selected'));
                        if (isSelected) {
                            filterTable(null);
                        } else {
                            circle.classList.add('selected');
                            filterTable(ym);
                        }
                    });
                    avatarRow.appendChild(circle);
                });

                li.appendChild(avatarRow);
                li.appendChild(table);

                list.appendChild(li);
            });
        })
        .catch((err) => {
            console.error('fetchAll error:', err);
        });
}
