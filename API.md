## 📂 API 목록

baseurl = localhost:8080

| Method | Endpoint                                     | 설명                    |
| ------ | -------------------------------------------- | ----------------------- |
| GET    | `${baseUrl}/api/showroom/:showroom_idx`      | 쇼룸 상세 조회          |
| GET    | `${baseUrl}/api/bottom/section`              | 하단 section list       |
| GET    | `${baseUrl}/api/bottom/section/:section_idx` | 하단 section list items |
| GET    | `${baseUrl}/api/purchased`                   | 구매내역 리스트         |
| GET    | `${baseUrl}/api/point`                       | 사과 보유 리스트        |
| POST   | `${baseUrl}/api/item`                        | room item 구매          |
| GET    | `${baseUrl}/api/reset`                       | db Data reset           |

room item 구매 body값 예시

```
type ItemsPayload = {
  items: number[];
};

{ items: [room_item_idx] }
```
