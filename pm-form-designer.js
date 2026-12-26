
(function (window) {

    // Prevent loading the library more than once
    if (window.PMFormDesigner) return;


    var PMFormDesigner = {};


    // =====================================================
    // INTERNAL: APPLY CSS CLASS
    // =====================================================

    function applyClass(className, ids) {

        if (!Array.isArray(ids)) {
            ids = [ids];
        }

        ids.forEach(function (id) {

            var element = document.getElementById(id);

            if (element) {
                element.classList.add(className);
            } else {
                console.warn("PMFormDesigner: Element not found:", id);
            }

        });

    }


    // =====================================================
    // PUBLIC: CSS CLASS FUNCTIONS
    // =====================================================

    PMFormDesigner.grid = function (ids) {
        applyClass("grid", ids);
    };

    PMFormDesigner.radio = function (ids) {
        applyClass("radio", ids);
    };

    PMFormDesigner.textFields = function (ids) {
        applyClass("custom-text-field", ids);
    };

    PMFormDesigner.textareas = function (ids) {
        applyClass("custom-textarea-field", ids);
    };

    PMFormDesigner.dropdowns = function (ids) {
        applyClass("dropdown", ids);
    };
    
    PMFormDesigner.checkbox = function (ids) {
        applyClass("checkbox", ids);
    };

    PMFormDesigner.checkgroup = function (ids) {
        applyClass("check_group_class ", ids);
    };
    // =====================================================
    // PUBLIC: CREATE COLLAPSIBLE SECTION
    // =====================================================

    PMFormDesigner.section = function (id, number, title, open) {

        var panel = document.getElementById(id);

        if (!panel) {
            console.warn("PMFormDesigner: Section not found:", id);
            return;
        }

        if (panel.dataset.collapseInitialized) {
            return;
        }

        if (open === undefined) {
            open = true;
        }

        // Create button
        var button = document.createElement("button");

        button.type = "button";
        button.className = "pm-collapse-button";


        // Create header
        var header = document.createElement("div");

        header.className = "section-header";

        var sectionNumber = document.createElement("div");
        sectionNumber.className = "section-number";
        sectionNumber.textContent = number;

        var content = document.createElement("div");
        content.className = "section-content";

        var sectionTitle = document.createElement("span");
        sectionTitle.className = "section-title";
        sectionTitle.textContent = title;

        content.appendChild(sectionTitle);

        var accent = document.createElement("div");
        accent.className = "section-accent";

        header.appendChild(sectionNumber);
        header.appendChild(content);
        header.appendChild(accent);


        // Create toggle control
        var control = document.createElement("span");
        control.className = "pm-collapse-control";

        var symbol = document.createElement("span");
        symbol.className = "pm-collapse-symbol";

        var label = document.createElement("span");
        label.className = "pm-collapse-label";

        control.appendChild(symbol);
        control.appendChild(label);

        button.appendChild(header);
        button.appendChild(control);


        // Insert button before panel
        panel.parentNode.insertBefore(button, panel);

        panel.classList.add("pm-collapse-target");
        panel.dataset.collapseInitialized = "true";


        // Update section state
        function updateState(isOpen) {

            panel.classList.toggle("pm-hidden", !isOpen);

            button.setAttribute("aria-expanded", String(isOpen));

            symbol.textContent = isOpen ? "−" : "+";
            label.textContent = isOpen ? "بستن" : "بازکردن";

            button.setAttribute(
                "aria-label",
                (isOpen ? "بستن بخش " : "بازکردن بخش ") + title
            );

        }


        // Initial state
        updateState(open);


        // Toggle on click
        button.addEventListener("click", function () {

            var isOpen =
                button.getAttribute("aria-expanded") === "true";

            updateState(!isOpen);

        });

    };


    // =====================================================
    // PUBLIC: CREATE MULTIPLE SECTIONS
    // =====================================================

    PMFormDesigner.sections = function (sections) {

        sections.forEach(function (section) {

            PMFormDesigner.section(
                section.id,
                section.number,
                section.title,
                section.open
            );

        });

    };


    // =====================================================
    // REGISTER LIBRARY
    // =====================================================

    window.PMFormDesigner = PMFormDesigner;

})(window);
