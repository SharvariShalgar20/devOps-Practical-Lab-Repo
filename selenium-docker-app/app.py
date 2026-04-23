from flask import Flask, request, render_template_string

app = Flask(__name__)

data = []

HTML = """
<h2>Simple CMS</h2>
<form method="POST">
Title: <input name="title"><br><br>
<button type="submit">Add</button>
</form>

<ul>
{% for item in data %}
<li>{{item}}</li>
{% endfor %}
</ul>
"""

@app.route('/', methods=['GET', 'POST'])
def home():
    if request.method == 'POST':
        title = request.form['title']
        if title:
            data.append(title)
    return render_template_string(HTML, data=data)

app.run(host='0.0.0.0', port=5000)