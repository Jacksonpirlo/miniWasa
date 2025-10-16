// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import { Message } from "@/database/models/message";
import { connectDB } from "@/lib/db";
import type { NextApiRequest, NextApiResponse } from "next";

type MessageData = {
  // sender?: string | null | undefined; // Cambiado a string para simplificar
  content?: string | null | undefined;
  createdAt?: Date | null | undefined;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<MessageData[] | { name: string } | {data: object} | {error: string}>,
) {
  try {
    await connectDB();
    const { type } = req.query;

    // ********`*********************** MessageS ******************************************************
    // Handle requests without type parameter or with type=Message
    if (!type || type === "Message") {
      if (req.method === "GET") {
        const Messages = await Message.find();
        return res.status(200).json(Messages);
      }

      if (req.method === "POST") {
        const {content} = req.body;
        
        if (!content) {
          return res.status(400).json({error: "Content is required"});
        }
        
        const createMessage = new Message({content});
        await createMessage.save();
        return res.status(200).json({name: "Message created", data: createMessage});
      }

    // if (req.method === "PUT") {
    //   const { id } = req.query;
    //   const {content} = req.body;
    //   const updatedMessage = await Message.findByIdAndUpdate(id, {content}, {new: true});
    //   return res.status(200).json({name: "Message updated", data: updatedMessage});
    // }

    // if (req.method === "DELETE") {
    //   const { id } = req.query;
    //   await Message.findByIdAndDelete(id);
    //   return res.status(200).json({name: "Message deleted"});
    // }
    }

    return res.status(400).json({ name: "Bad Request" });
  } catch (error) {
    console.error("API Error:", error);
    return res.status(500).json({ error: error instanceof Error ? error.message : "Internal server error" });
  }
}