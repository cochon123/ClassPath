#!/bin/bash

BASE_URL="http://localhost:3001"

echo "=== Testing ScheduleGPT API ==="
echo ""

# 1. Test Health Check
echo "1. Health Check..."
curl -s "$BASE_URL" | jq '.'
echo ""
echo ""

# 2. Create Program
echo "2. Create Program..."
PROGRAM_RESPONSE=$(curl -s -X POST "$BASE_URL/programs" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Bachelor of Computer Science",
    "code": "CS_BSC",
    "description": "Undergraduate computer science program",
    "duration": 8
  }')
echo "$PROGRAM_RESPONSE" | jq '.'
PROGRAM_ID=$(echo "$PROGRAM_RESPONSE" | jq -r '.id')
echo "Created Program ID: $PROGRAM_ID"
echo ""

# 3. Get All Programs
echo "3. Get All Programs..."
curl -s "$BASE_URL/programs" | jq '.'
echo ""

# 4. Get Program by Code
echo "4. Get Program by Code..."
curl -s "$BASE_URL/programs/code/CS_BSC" | jq '.'
echo ""

# 5. Create Courses
echo "5. Create Courses..."
for i in {1..3}; do
  case $i in
    1)
      COURSE_CODE="CS101"
      COURSE_NAME="Introduction to Computer Science"
      CREDITS=3
      HOURS=4
      SEMESTER=1
      ;;
    2)
      COURSE_CODE="CS102"
      COURSE_NAME="Data Structures"
      CREDITS=3
      HOURS=4
      SEMESTER=2
      ;;
    3)
      COURSE_CODE="CS201"
      COURSE_NAME="Algorithms"
      CREDITS=4
      HOURS=5
      SEMESTER=3
      ;;
  esac

  COURSE_RESPONSE=$(curl -s -X POST "$BASE_URL/courses" \
    -H "Content-Type: application/json" \
    -d "{
      \"programId\": \"$PROGRAM_ID\",
      \"code\": \"$COURSE_CODE\",
      \"name\": \"$COURSE_NAME\",
      \"credits\": $CREDITS,
      \"description\": \"Course description for $COURSE_CODE\",
      \"hoursPerWeek\": $HOURS,
      \"semester\": $SEMESTER
    }")
  echo "$COURSE_RESPONSE" | jq '.'
  echo ""
done

# 6. Get All Courses
echo "6. Get All Courses..."
curl -s "$BASE_URL/courses" | jq '.'
echo ""

# 7. Get Courses by Program
echo "7. Get Courses by Program..."
curl -s "$BASE_URL/courses/program/$PROGRAM_ID" | jq '.'
echo ""

# 8. Create Schedule
echo "8. Create Schedule..."
SCHEDULE_RESPONSE=$(curl -s -X POST "$BASE_URL/schedules" \
  -H "Content-Type: application/json" \
  -d '{
    "userHash": "test-user-123",
    "semester": 1,
    "year": 2024,
    "status": "draft"
  }')
echo "$SCHEDULE_RESPONSE" | jq '.'
SCHEDULE_ID=$(echo "$SCHEDULE_RESPONSE" | jq -r '.id')
echo "Created Schedule ID: $SCHEDULE_ID"
echo ""

# 9. Get All Schedules
echo "9. Get All Schedules..."
curl -s "$BASE_URL/schedules" | jq '.'
echo ""

# 10. Create Preference
echo "10. Create Preference..."
COURSE_ID=$(curl -s "$BASE_URL/courses?programId=$PROGRAM_ID" | jq -r '.[0].id')
PREF_RESPONSE=$(curl -s -X POST "$BASE_URL/preferences" \
  -H "Content-Type: application/json" \
  -d "{
    \"userHash\": \"test-user-123\",
    \"courseId\": \"$COURSE_ID\",
    \"priority\": 3,
    \"preferredTimes\": \"[\\\"09:00-12:00\\\"]\",
    \"avoidDays\": \"[6, 7]\",
    \"notes\": \"Prefer morning classes\"
  }")
echo "$PREF_RESPONSE" | jq '.'
echo ""

# 11. Get User Preferences
echo "11. Get User Preferences..."
curl -s "$BASE_URL/preferences/user/test-user-123" | jq '.'
echo ""

echo "=== Test Complete ==="
echo ""
echo "Summary:"
echo "- Program ID: $PROGRAM_ID"
echo "- Schedule ID: $SCHEDULE_ID"
echo ""
echo "Access Swagger UI at: $BASE_URL/api"
