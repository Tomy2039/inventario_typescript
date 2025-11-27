import express from "express";
import cors from "cors";
import morgan from "morgan";

const app = express();

//midlewares
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.listen(process.env.PORT || 3000, () => {
  console.log("Servidor corriendo en el puerto 3000");
});
