function ApprovalTable(options) {

    var settings = $.extend({
        container: "",
        columns: [],
        rows: [],
        readonly: false
    }, options);

    var table = $(settings.container);

    if (!table.length) {
        console.warn("ApprovalTable: Container not found.");
        return;
    }

    var instanceId = "approval_" + Math.random()
        .toString(36).substr(2, 9);

    // --------------------------------------------------
    // TABLE HTML
    // --------------------------------------------------

    function render() {

        var html = '';

        html += '<table dir="rtl" style="' +
            'width:100%;border-collapse:collapse;' +
            'font-family:Tahoma,Arial,sans-serif;' +
            'font-size:13px;color:#334155;' +
            'text-align:right;border:1px solid #DCE4EB;">';

        // Headers
        html += '<thead><tr style="background:#526D82;color:white;">';

        $.each(settings.columns, function (i, column) {

            html += '<th style="' +
                'padding:13px 12px;' +
                'border:1px solid #DCE4EB;' +
                'width:' + (column.width || 'auto') + ';' +
                (column.align ? 'text-align:' + column.align + ';' : '') +
                '">' + column.title + '</th>';
        });

        html += '</tr></thead><tbody>';

        // Rows
        $.each(settings.rows, function (i, row) {

            html += '<tr style="background:' +
                (i % 2 === 0 ? '#F8FAFC' : '#FFFFFF') + ';">';

            // Parameter
            html += '<td style="' + cellStyle(true) + '">' +
                row.parameter + '</td>';

            // Acceptance criteria
            html += '<td style="' + cellStyle(false) + '">' +
                row.criteria + '</td>';

            // Approval
            html += '<td style="' + cellStyle(false) +
                'text-align:center;">' +
                '<div class="approval-card-group" ' +
                'data-index="' + i + '"></div>' +
                '</td>';

            html += '</tr>';
        });

        html += '</tbody></table>';

        table.html(html);
    }

    function cellStyle(bold) {

        return 'padding:13px 12px;' +
            'border:1px solid #DCE4EB;' +
            (bold ? 'font-weight:bold;' : '');
    }

    // --------------------------------------------------
    // APPROVAL CARDS
    // --------------------------------------------------

    function buildCards(group, index) {

        var name = instanceId + "_" + index;

        var html = '<div style="display:flex;gap:8px;">';

        html += cardOption(name, "1", "✓", "تایید");
        html += cardOption(name, "2", "✕", "رد");

        html += '</div>';

        group.html(html);
    }

    function cardOption(name, value, icon, label) {

        var disabled = settings.readonly ? 'disabled' : '';

        var border = value == "1" ? '#BBF7D0' : '#FECACA';
        var background = value == "1" ? '#F0FDF4' : '#FEF2F2';
        var color = value == "1" ? '#166534' : '#991B1B';

        return '<label style="flex:1;cursor:' +
            (settings.readonly ? 'default' : 'pointer') + ';">' +

            '<input type="radio" name="' + name +
            '" value="' + value + '" ' + disabled +
            ' style="display:none;">' +

            '<span class="approval-option" data-value="' +
            value + '" style="' +
            'display:flex;align-items:center;justify-content:center;' +
            'gap:6px;padding:11px 6px;' +
            'border:1px solid ' + border + ';' +
            'border-radius:7px;background:' + background + ';' +
            'color:' + color + ';font-weight:bold;' +
            'text-align:center;transition:all .15s;">' +

            '<span>' + icon + '</span> ' + label +

            '</span></label>';
    }

    // --------------------------------------------------
    // SYNCHRONIZATION
    // --------------------------------------------------

    function updateDisplay(group, value) {

        group.find(".approval-option").css({
            opacity: 0.35,
            boxShadow: "none"
        });

        group.find("input").prop("checked", false);

        if (value == "1" || value == "2") {

            group.find("input[value='" + value + "']")
                .prop("checked", true);

            group.find(".approval-option[data-value='" +
                value + "']").css({
                opacity: 1,
                boxShadow: "0 0 0 2px rgba(82,109,130,0.15)"
            });
        }
    }

    function syncRow(index) {

        var row = settings.rows[index];

        if (!row.field) return;

        var group = table.find(
            '.approval-card-group[data-index="' + index + '"]'
        );

        updateDisplay(group, $(row.field).getValue());
    }

    function initializeRows() {

        $.each(settings.rows, function (i, row) {

            var group = table.find(
                '.approval-card-group[data-index="' + i + '"]'
            );

            buildCards(group, i);

            syncRow(i);

            if (!settings.readonly && row.field) {

                group.on("change", "input", function () {

                    var value = $(this).val();

                    $(row.field).setValue(value);

                    updateDisplay(group, value);
                });
            }

            if (row.field) {

                $(row.field).on("change", function () {
                    syncRow(i);
                });
            }
        });
    }

    // --------------------------------------------------
    // INITIALIZATION
    // --------------------------------------------------

    render();
    initializeRows();

    // Public API
    return {
        refresh: function () {

            $.each(settings.rows, function (i) {
                syncRow(i);
            });
        }
    };
}