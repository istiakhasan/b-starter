/* eslint-disable no-console */
import { Server } from "http";
import mongoose from "mongoose";
import app from "./app";
process.on("uncaughtException", (error) => {
  process.exit(1);
});

let server: Server;

async function bootstrap() {
  try {
    await mongoose.connect(
      "mongodb+srv://istiakhasaninfo_db_user:bQVGJ2ohgZEFzEhT@cluster0.7w8v2ec.mongodb.net/test" as string
    );
    console.log(`🛢   Database is connected successfully`);

    server = app.listen(3000, () => {
      console.log(`Application  listening on port ${3000}`);
    });
  } catch (err) {
    console.log("Failed to connect database", err);
  }

  process.on("unhandledRejection", (error) => {
    if (server) {
      server.close(() => {
        console.error(error);
        process.exit(1);
      });
    } else {
      process.exit(1);
    }
  });
}

bootstrap();
