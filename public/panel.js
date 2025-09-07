
var settings = {
    backendUrl: location.protocol + "://" + location.host,
    apiKey: "b6e202dd-bf8b-4152-b317-bf57c419bb3f"
};

var elements = {
    lowerThird: {
        fields: {
            headline: $("#lower-third-headline"),
            subheadline: $("#lower-third-subheadline")
        },
        button: {
            clearHeadline: $("#clear-lower-third-headline"),
            clearSubheadline: $("#clear-lower-third-subheadline"),
            update: $("#lower-third-preset-update"),
            change: $("#lower-third-preset-change"),
            add: $("#lower-third-preset-add"),
            remove: $("#lower-third-preset-remove"),
        },
        presets: $("#lower-third-presets"),
        presetEditor: $("#lower-third-preset-editor"),
        activePreset: {}
    },
    nowPlaying: {
        field: $("#program-name"),
        button: {
            clear: $("#clear-program-name"),
            update: $("#now-playing-preset-update"),
            change: $("#now-playing-preset-change"),
            add: $("#now-playing-preset-add"),
            remove: $("#now-playing-preset-remove"),
        },
        presets: $("#now-playing-presets"),
        presetEditor: $("#now-playing-preset-editor"),
        activePreset: {}
    },
    live: {
        isLiveBtn: $("#toggle-on-live"),
        field: $("#live-location"),
        button: {
            clear: $("#clear-live-location"),
            update: $("#live-location-update"),
            change: $("#live-location-change"),
        }
    },
    qrCode: {
        field: $("#qrcode"),
        button: {
            clear: $("#clear-qrcode"),
            update: $("#update-qrcode"),
            change: $("#change-qrcode"),
        }
    },
    backend: {
        fields: {
            backendServer: $("#backend-server"),
            apiKey: $("#api-key")
        },
        button: {
            saveSettings: $("#apply-backend-changes"),
            reloadWindow: $("#reload-window")
        }
    }
};

var presets = {
    lowerThird: {
        set: new Set(),
        add: function(headline, subheadline) {
            var thisSet = this;
            var elem = $(
               `<button type="button" class="list-group-item list-group-item-action lower-third-preset">
                    <div class="d-flex flex-row">
                        <div class="font-weight-bold headline">${
                            ((!!headline && headline != "") || (!!subheadline && headline != ""))?
                            headline :
                            "<i>No lower third</i>"
                        }</div>
                        <div class="subheadline">${(!!subheadline && subheadline != "")? subheadline : ""}</div>
                    </div>
                </button>`
            ).appendTo(elements.lowerThird.presets);
            var preset = Object.seal({
                headline: headline,
                subheadline: subheadline,
                elem: elem,
                update: function() {
                    this.elem.find(".headline").text(this.headline);
                    this.elem.find(".subheadline").text(this.subheadline);
                },
                delete: function() {
                    this.elem.remove();
                    thisSet.set.delete(this);
                }
            });
            elem.on("click", function() {
                thisSet.active = preset;
                elements.lowerThird.presets.children().removeClass("active");
                elements.lowerThird.activePreset = $(this).addClass("active");
                elements.lowerThird.fields.headline.val(preset.headline);
                elements.lowerThird.fields.subheadline.val(preset.subheadline);
            });
            elem.on("dblclick", function() {
                elements.lowerThird.presets.children().removeClass("sent");
                if (!elem.hasClass("sent")) elem.addClass("sent");
            });
            this.set.add(preset);
            elements.lowerThird.fields.headline.val("");
            elements.lowerThird.fields.subheadline.val("");
        },
        active: {},
        sendChanges: function() {
            fetch(settings.backendUrl, {
                method: "POST",
                body: this.active.headline + "\n" + this.active.subheadline,
                headers: {
                    authorization: "Bearer " + settings.apiKey
                }
            });
        }
    },
    nowPlaying: {
        set: new Set(),
        add: function(prog) {
            var thisSet = this;
            var elem = $(
               `<button type="button" class="list-group-item list-group-item-action now-playing-preset">
                    <div class="d-flex flex-row">
                        <div class="font-weight-bold prog">${(!!prog && prog != "")? prog : "<i>No program</i>"}</div>
                    </div>
                </button>`
            ).appendTo(elements.nowPlaying.presets);
            var preset = {
                prog: prog,
                elem: elem,
                update: function() {
                    this.elem.find(".prog").text(this.prog);
                },
                delete: function() {
                    this.elem.remove();
                    thisSet.set.delete(this);
                }
            };
            elem.on("click", function() {
                thisSet.active = preset;
                elements.nowPlaying.presets.children().removeClass("active");
                elements.nowPlaying.activePreset = $(this).addClass("active");
                elements.nowPlaying.field.val(preset.prog);
            });
            elem.on("dblclick", function() {
                elements.nowPlaying.presets.children().removeClass("sent");
                if (!elem.hasClass("sent")) elem.addClass("sent");
            });
            this.set.add(preset);
            elements.nowPlaying.field.val("");
        },
        active: {}
    }
};

var live = {
    isLive: false,
    location: ""
};

var qrCode = {
    content: ""
};

function onDOMContentLoaded() {
    (function() {
        elements.backend.fields.backendServer.val(settings.backendUrl);
        elements.backend.fields.apiKey.val(settings.apiKey);
        elements.backend.button.reloadWindow.on("click", location.reload);
        elements.backend.button.saveSettings.on("click", function() {
            settings.backendUrl = elements.backend.fields.backendServer.val();
            settings.apiKey = elements.backend.fields.apiKey.val();
        });
    })();
    (function() {
        var currentSection = elements.lowerThird;
        currentSection.button.clearHeadline.on("click", function() {
            currentSection.fields.headline.val("");
        });
        currentSection.button.clearSubheadline.on("click", function() {
            currentSection.fields.subheadline.val("");
        });
        currentSection.button.add.on("click", function() {
            presets.lowerThird.add(currentSection.fields.headline.val(), currentSection.fields.subheadline.val());
            currentSection.presetEditor.collapse("hide");
        });
        currentSection.presetEditor.on("submit", function(x) {
            x.preventDefault();
            if (presets.lowerThird.active != {}) {
                presets.lowerThird.active.headline = currentSection.fields.headline.val();
                presets.lowerThird.active.subheadline = currentSection.fields.subheadline.val()
                presets.lowerThird.active.update()
                currentSection.presetEditor.collapse("hide");
            }
        });
        currentSection.button.change.on("click", function() {
            currentSection.presetEditor.trigger("submit");
        });
        currentSection.button.remove.on("click", function() {
            if (presets.lowerThird.active != {}) {
                presets.lowerThird.active.delete();
                currentSection.fields.headline.val("");
                currentSection.fields.subheadline.val("");
                currentSection.presetEditor.collapse("hide");
            }
        });
    })();
    (function() {
        var currentSection = elements.nowPlaying;
        currentSection.button.clear.on("click", function() {
            currentSection.field.val("");
        });
        currentSection.button.add.on("click", function() {
            presets.nowPlaying.add(currentSection.field.val());
            currentSection.presetEditor.collapse("hide");
        });
        currentSection.presetEditor.on("submit", function(x) {
            x.preventDefault();
            if (presets.nowPlaying.active != {}) {
                presets.nowPlaying.active.prog = currentSection.field.val();
                presets.nowPlaying.active.update()
                currentSection.presetEditor.collapse("hide");
            }
        });
        currentSection.button.change.on("click", function() {
            currentSection.presetEditor.trigger("submit");
        });
        currentSection.button.remove.on("click", function() {
            if (presets.nowPlaying.active != {}) {
                presets.nowPlaying.active.delete();
                currentSection.field.val("");
                currentSection.presetEditor.collapse("hide");
            }
        });
    })();
    (function() {
        var currentSection = elements.live;
        currentSection.isLiveBtn.on("click", function() {
            live.isLive = !live.isLive;
            if (live.isLive) {
                if (!$(this).hasClass("active"))
                    $(this).addClass("active");
                $(this).children(".state").text("on");
            } else {
                if ($(this).hasClass("active"))
                    $(this).removeClass("active");
                $(this).children(".state").text("off");
            }
        });
        currentSection.button.clear.on("click", function() {
            currentSection.field.val("");
        });
    })();
}
document.addEventListener("DOMContentLoaded", onDOMContentLoaded);