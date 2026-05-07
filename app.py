# app.py — Tomato Nutrient Planner
# Routes only. All logic lives in utils/.

from flask import Flask, render_template, request
from utils.translations import get_translation, LANGUAGE_OPTIONS
from utils.calculator import to_acres, calculate_npk

app = Flask(__name__)

def _get_lang():
    lang = request.args.get("lang") or request.form.get("lang", "en")
    valid = {code for code, _ in LANGUAGE_OPTIONS}
    return lang if lang in valid else "en"

@app.route("/", methods=["GET"])
def index():
    lang = _get_lang()
    t    = get_translation(lang)
    return render_template("index.html", t=t, lang=lang,
                           lang_options=LANGUAGE_OPTIONS, error=None)

@app.route("/calculate", methods=["POST"])
def calculate():
    lang = _get_lang()
    t    = get_translation(lang)
    raw_land = request.form.get("land_size", "").strip()
    unit     = request.form.get("unit", "acre")
    stage    = request.form.get("stage", "vegetative")

    try:
        land_size = float(raw_land)
        if land_size <= 0:
            raise ValueError
    except ValueError:
        return render_template("index.html", t=t, lang=lang,
                               lang_options=LANGUAGE_OPTIONS,
                               error=t["error_land"],
                               prev_land=raw_land, prev_unit=unit, prev_stage=stage)

    acres = to_acres(land_size, unit)
    npk   = calculate_npk(acres, stage)
    return render_template("result.html", t=t, lang=lang,
                           lang_options=LANGUAGE_OPTIONS,
                           land_size=land_size, unit=unit, acres=acres,
                           stage=stage,
                           stage_display=t["stages"].get(stage, stage),
                           recommendation=t["recommendations"].get(stage, ""),
                           **npk)

if __name__ == "__main__":
    app.run(debug=True)