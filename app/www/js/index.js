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

                const titleRow = document.createElement('div');
                titleRow.className = 'title-row';

                const titleText = document.createElement('span');
                titleText.className = 'title-text';
                titleText.textContent = fund.relational_id + ' : ' + fund.name;

                const btnGroup = document.createElement('div');
                btnGroup.className = 'btn-group';

                ['page', 'dialog', 'bottom'].forEach((label) => {
                    const btn = document.createElement('button');
                    btn.className = 'title-btn btn-' + label;
                    btn.textContent = label;

                    if (label === 'page') {
                        btn.addEventListener('click', () => {
                            localStorage.setItem('selectedFund', JSON.stringify(fund));
                            window.location.href = 'detail.html';
                        });
                    }

                    if (label === 'dialog') {
                        btn.addEventListener('click', () => {
                            openDialog(fund);
                        });
                    }

                    if (label === 'bottom') {
                        btn.addEventListener('click', () => {
                            openBottomSheet(fund);
                        });
                    }

                    btnGroup.appendChild(btn);
                });

                titleRow.appendChild(titleText);
                titleRow.appendChild(btnGroup);
                li.appendChild(titleRow);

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

    document.getElementById('dialog-overlay').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeDialog();
    });

    document.getElementById('bottom-overlay').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeBottomSheet();
    });

}

function openDialog(fund) {
    document.getElementById('dialog-title').textContent =
        fund.relational_id + ' : ' + fund.name;

    const table = document.getElementById('dialog-table');
    table.innerHTML = '';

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

    document.getElementById('dialog-overlay').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeDialog() {
    document.getElementById('dialog-overlay').classList.add('hidden');
    document.body.style.overflow = '';
}

function openBottomSheet(fund) {
    document.getElementById('bottom-title').textContent =
        fund.relational_id + ' : ' + fund.name;

    const table = document.getElementById('bottom-table');
    table.innerHTML = '';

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

    const overlay = document.getElementById('bottom-overlay');
    overlay.classList.remove('hidden');
    overlay.classList.remove('closing');
    document.body.style.overflow = 'hidden';
}

function closeBottomSheet() {
    const overlay = document.getElementById('bottom-overlay');
    overlay.classList.add('closing');
    overlay.addEventListener('animationend', () => {
        overlay.classList.add('hidden');
        overlay.classList.remove('closing');
        document.body.style.overflow = '';
    }, { once: true });
}
