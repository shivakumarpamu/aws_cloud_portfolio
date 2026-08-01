import json
import boto3
dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('user_profile')

def lambda_handler(event, context):
    response = table.scan()

    return {
        'statusCode': 200,
        'headers': {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token',
            'Access-Control-Allow-Credentials': True,
            'Content-Type': 'application/json'
        },
        'body': json.dumps(response['Items'])
        }