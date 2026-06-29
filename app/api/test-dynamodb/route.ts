import { PutCommand } from "@aws-sdk/lib-dynamodb"
import { docClient, TABLE_NAME } from "@/lib/dynamodb"

export async function GET() {
  const now = new Date().toISOString()

  const testItem = {
    PK: "USER#demo-user",
    SK: `TEST#${now}`,
    entityType: "TEST",
    message: "MochiDo connected to DynamoDB",
    createdAt: now,
  }

  await docClient.send(
    new PutCommand({
      TableName: TABLE_NAME,
      Item: testItem,
    })
  )

  return Response.json({
    success: true,
    item: testItem,
  })
}