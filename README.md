How to setup and run the website

After cloning the website, open terminal inside the root directory (preferably git bash), after which execute the following commands in the terminal window:

```npm i``` or ```npm install```

If dependency error occurs, run the following:

```npm install --legacy-peer-deps```

You can also run

```npm install --force``` but this command may break a lot of packages during production.

After all the dependencies are installed run the following command to host the website:

```npm run dev```

The website should be hosted on the following ports:

```
  ➜  Local:   http://localhost:8080/
  ➜  Network: http://192.168.56.1:8080/
  ➜  Network: http://10.165.194.140:8080/
```