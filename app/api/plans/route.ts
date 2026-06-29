import { GetCommand, PutCommand, QueryCommand } from "@aws-sdk/lib-dynamodb"
import { docClient, TABLE_NAME } from "@/lib/dynamodb"

function cleanUserId(userId: string | null | undefined) {
  return userId && userId.trim().length > 0 ? userId : "demo-user"
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  const userId = cleanUserId(url.searchParams.get("userId"))
  const planId = url.searchParams.get("planId")

  if (planId) {
    const result = await docClient.send(
      new GetCommand({
        TableName: TABLE_NAME,
        Key: {
          PK: `USER#${userId}`,
          SK: `PLAN#${planId}`,
        },
      })
    )

    return Response.json({
      success: true,
      userId,
      plan: result.Item?.plan || null,
      plans: result.Item?.plan ? [result.Item.plan] : [],
    })
  }

  const result = await docClient.send(
    new QueryCommand({
      TableName: TABLE_NAME,
      KeyConditionExpression: "PK = :pk AND begins_with(SK, :sk)",
      ExpressionAttributeValues: {
        ":pk": `USER#${userId}`,
        ":sk": "PLAN#",
      },
      ScanIndexForward: false,
      Limit: 20,
    })
  )

  const plans = (result.Items || [])
    .map((item) => item.plan)
    .filter(Boolean)

  return Response.json({
    success: true,
    userId,
    plan: plans[0] || null,
    plans,
  })
}

export async function POST(request: Request) {
  const body = await request.json()
  const now = new Date().toISOString()

  const userId = cleanUserId(body.userId)
  const planId = body.planId || `plan-${Date.now()}`

  const plan = {
    ...body,
    userId,
    planId,
    updatedAt: now,
  }

  const item = {
    PK: `USER#${userId}`,
    SK: `PLAN#${planId}`,
    entityType: "PLAN",
    userId,
    userName: plan.userName || "Mochi friend",
    planId,
    goalTitle: plan.goalTitle,
    goalType: plan.goalType,
    visualWorld: plan.visualWorld,
    repeatType: plan.repeatType,
    plan,
    createdAt: plan.createdAt || now,
    updatedAt: now,
  }

  await docClient.send(
    new PutCommand({
      TableName: TABLE_NAME,
      Item: item,
    })
  )

  return Response.json({
    success: true,
    userId,
    plan,
  })
}