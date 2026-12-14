# DynamoDB library catalogue

A small library app: add books, search them, lend them out and take them back. It's an exercise in modelling data in DynamoDB, where you design the table around the questions you'll ask.

## The data model

Everything about a book, including who has it, lives in one item. That means borrowing a book is a single write.

| Question | How it's answered |
|---|---|
| Get this exact book | Table key: `BookID` + `ISBN` |
| Find by ISBN, title or author | One index for each |
| What's available right now? | An index on `BorrowingStatus` |

## Run it

You need Node and Docker. No AWS account: it runs against DynamoDB Local.

```bash
docker run -d -p 8000:8000 amazon/dynamodb-local
npm install
cp .env.example .env
npm run setup-library-table     # creates the table and its indexes
npm run dev                     # http://localhost:3000
```

Tests: `npm test`.

## Known limits

- **Two people can borrow the same copy.** The page hides the button, but the API doesn't check that the book is still available. The fix is a conditional write.
- Each index matches whole values, so searching "Half of a Yellow" won't find "Half of a Yellow Sun".
- The book list reads the whole table, which is fine for hundreds of books and not for millions.
- The pages share helpers with the database code, so the AWS SDK ends up in the browser bundle. Splitting those files would fix it.
- One copy of each book, and the tests cover only the home page.

Built with Next.js, TypeScript, the AWS SDK v3, Zod, Redux Toolkit Query and Chakra UI.
