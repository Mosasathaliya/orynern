from flask import Flask
import markdown
import os

app = Flask(__name__)

@app.route('/')
def hello_world():
    try:
        with open("/app/CHANGELOG.md", 'r') as f:
            changelog_content = f.read()
        html = markdown.markdown(changelog_content)
        return html
    except Exception as e:
        return str(e)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=8080)
