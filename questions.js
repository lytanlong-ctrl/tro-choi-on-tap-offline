const lessons = [
  {
    "id": 1,
    "title": "Quan sát và đo độ dài",
    "chapter": "Kĩ năng đo",
    "icon": "📏",
    "page": 1,
    "end": 1,
    "quiz": [
      {
        "type": "mcq",
        "phase": 0,
        "prompt": "Một bạn muốn đo chiều dài chiếc lá khoảng 9 cm. Dụng cụ nào phù hợp nhất?",
        "options": [
          "Thước chia vạch milimét",
          "Cân điện tử",
          "Đồng hồ",
          "Nhiệt kế"
        ],
        "answer": "Thước chia vạch milimét",
        "explain": "Thước có vạch milimét giúp đọc được chiều dài của chiếc lá.",
        "hints": [
          "Chọn dụng cụ đo độ dài."
        ],
        "id": "sample-1",
        "lesson": 1
      },
      {
        "type": "tf",
        "phase": 1,
        "prompt": "Khi ghi kích thước của chiếc lá, nên ghi cả số đo và đơn vị.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": "Đúng",
        "explain": "Đơn vị cho biết cách hiểu trị số đo.",
        "hints": [
          "So sánh 9 mm với 9 cm."
        ],
        "id": "sample-2",
        "lesson": 1
      }
    ],
    "short": {
      "type": "short",
      "phase": 2,
      "prompt": "Ba chiếc lá dài lần lượt 7 cm, 9 cm và 11 cm. Chiếc dài nhất hơn chiếc ngắn nhất bao nhiêu xentimét?",
      "answer": "4",
      "explain": "Lấy 11 trừ 7, được 4 cm.",
      "hints": [
        "Lấy số đo lớn nhất trừ số đo nhỏ nhất."
      ],
      "id": "sample-3",
      "lesson": 1
    },
    "exercises": [
      {
        "type": "oral",
        "phase": 2,
        "prompt": "Hai nhóm đo được chiều dài của cùng một chiếc lá chênh nhau 2 mm. Em sẽ kiểm tra như thế nào?",
        "explain": "Đặt đầu lá tại vạch 0, giữ lá thẳng, thống nhất cách đọc thước rồi đo lại.",
        "hints": [
          "Kiểm tra vị trí vạch 0 và cách đặt lá."
        ],
        "id": "sample-4",
        "lesson": 1
      }
    ],
    "questions": [
      {
        "type": "mcq",
        "phase": 0,
        "prompt": "Một bạn muốn đo chiều dài chiếc lá khoảng 9 cm. Dụng cụ nào phù hợp nhất?",
        "options": [
          "Thước chia vạch milimét",
          "Cân điện tử",
          "Đồng hồ",
          "Nhiệt kế"
        ],
        "answer": "Thước chia vạch milimét",
        "explain": "Thước có vạch milimét giúp đọc được chiều dài của chiếc lá.",
        "hints": [
          "Chọn dụng cụ đo độ dài."
        ],
        "id": "sample-1",
        "lesson": 1
      },
      {
        "type": "tf",
        "phase": 1,
        "prompt": "Khi ghi kích thước của chiếc lá, nên ghi cả số đo và đơn vị.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": "Đúng",
        "explain": "Đơn vị cho biết cách hiểu trị số đo.",
        "hints": [
          "So sánh 9 mm với 9 cm."
        ],
        "id": "sample-2",
        "lesson": 1
      }
    ],
    "application": {
      "type": "short",
      "phase": 2,
      "prompt": "Ba chiếc lá dài lần lượt 7 cm, 9 cm và 11 cm. Chiếc dài nhất hơn chiếc ngắn nhất bao nhiêu xentimét?",
      "answer": "4",
      "explain": "Lấy 11 trừ 7, được 4 cm.",
      "hints": [
        "Lấy số đo lớn nhất trừ số đo nhỏ nhất."
      ],
      "id": "sample-3",
      "lesson": 1
    }
  }
];
const reviewsV4 = [[...lessons[0].quiz, lessons[0].short, ...lessons[0].exercises]];
