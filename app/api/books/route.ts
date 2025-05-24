import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Book from "@/models/book";

export async function GET(req: NextRequest) {
  try {
    await dbConnect();

    const category = req.nextUrl.searchParams.get("category");
    // console.log( category);

    let books;

    if (category) {
      books = await Book.find({
        category
      });
    } else {
      books = await Book.find();
    }

    // console.log( books);
    return NextResponse.json(books, { status: 200 });

  } catch (error: unknown) {
  if (error instanceof Error) {
    console.error("API Error:", error.message, error.stack);
  } else {
    console.error("Unexpected error", error);
  }
  return NextResponse.json(
    { error: "Internal Server Error" },
    { status: 500 }
  );
}
}


// export async function POST(req: NextRequest) {
//   try {
//     await dbConnect();
//     const body = await req.json();

//     const newBook = await Book.create(body);
//     // console.log(newBook);
//     return NextResponse.json(newBook, { status: 201 });
//   } catch (error) {
//     console.error("Insert Error:", error);
//     return NextResponse.json({ error: "Failed to insert book" }, { status: 500 });
//   }
// }