from flask import Flask, request, render_template_string

app = Flask(__name__)

contents = []

HTML = """
<h2>Content Management System</h2>
<form method="POST">
    Title: <input type="text" name="title"><br><br>
    Description: <input type="text" name="desc"><br><br>
    <button type="submit">Add Content</button>
</form>

<h3>Contents:</h3>
<ul>
{% for item in contents %}
<li><b>{{item[0]}}</b>: {{item[1]}}</li>
{% endfor %}
</ul>
"""

@app.route('/', methods=['GET', 'POST'])
def home():
    if request.method == 'POST':
        title = request.form['title']
        desc = request.form['desc']
        contents.append((title, desc))
    return render_template_string(HTML, contents=contents)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)