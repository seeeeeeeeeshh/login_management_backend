npm init -y

in package.json, add "type":"module"
replace(in scripts)
    "scripts":{
    "start":"nodemon index.js",
    "dev":"nodemon index.js"
    },

npm i express
    copy mongodb code

crud sequence
    schema
    model
    service
    controller
    route
    index.js

send mail
    nodemailer

    steps
        login
            email, password
        send mail
            to,
            subject,
            html

localhost:8000/file/single
    post

localhost:8000/file/multiple
