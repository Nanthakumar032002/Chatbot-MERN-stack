const express = require('express');
const app = express();
const port = 3000;
const cors = require('cors');
const connectDb = require('./config/db');
const initSocket = require('./socket');
require("dotenv").config();
const http = require("http");

const itemRoutes = require('./routes/Itemroute');
const imageupload = require('./routes/Imageroute');
const SignupPage = require('./routes/Userroutes');
const ConversationRoutes = require("./routes/conversationRoutes");
const messageRoutes = require("./routes/messageRoutes");

const server = http.createServer(app);


app.use(express.json());
app.use(cors());

connectDb();
initSocket(server);

app.use('/api',itemRoutes);
app.use('/api/user',SignupPage )
app.use('/api/upload',imageupload)
app.use("/api/conversations", ConversationRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/user",messageRoutes);



app.listen(port,()=>{
    console.log(`server is running on http://localhost:${port}`)
})


