---
title: DB에서 사업까지
aliases: [DB-to-Business Map, DB와 서비스 연결]
tags: [hbti, wiki/map, business, public]
implementation_status: implemented
artifact_status: public-navigation
runtime_status: documentation
last_verified: 2026-08-17
publish: true
permalink: "guide/db-to-business"
# graph-meta:start
graph_node_id: "document:가이드/DB와 사업.md"
knowledge_layer: "governance-index"
db_connection_mode: "mixed-index"
business_use_status: "internal-governance"
db_refs:
  hbti_types: []
  questions: []
  nutrients: []
  health_concerns: []
  references: []
# graph-meta:end
---

# DB에서 사업까지

하루두알은 DB에 기록된 연결을 바로 고객 추천이나 제품 주장으로 사용하지 않는다. 해석, 서비스 규칙, 검증과 승인 단계를 거쳐야 한다.

데이터 조각이 어떻게 이어지는지는 [[가이드/데이터 모델|데이터 모델]]에서 확인할 수 있다. 이 페이지는 그 연결을 사업 적용 단계로 옮기는 조건만 다룬다.

```mermaid
flowchart LR
    A[DB 사실] --> B[해석 기준]
    B --> C[서비스 규칙]
    C --> D[사업 적용]
    E[연구와 검증] -. 보강 .-> B
    E -. 검증 .-> C
    E -. 승인 .-> D
```

## 단계별 역할

| 단계 | 의미 | 대표 문서 |
|---|---|---|
| DB 사실 | 현재 DB에 저장된 문항, 유형, 영양소, 관계 | [근거와 한계](근거와%20한계.md) |
| 해석 기준 | DB 연결을 설명 문구로 바꾸는 원칙과 제한 | [HBTI 소개](../HBTI/소개.md), [유형 해석 기준](../HBTI/유형%20해석%20기준.md) |
| 서비스 규칙 | 유형과 개별 응답을 화면과 추천 로직에 반영하는 방식 | [개인화 안내](../개인화/개인화%20소개.md) |
| 제품 판단 | 성분, 제형, 용량, 안전성과 사용자 적합성 평가 | [영양제 평가](../영양제/영양제%20평가.md) |
| 사업 적용 | 리포트, 제휴상품, 구독, ODM으로 확장하는 조건 | [사업화 안내](../사업화/사업화%20소개.md) |
| 연구·검증 | 국가조사 대조, 정량화, 전문가 검수와 실증 | [연구 계획](../연구/연구%20소개.md) |

## 적용 전 확인

1. DB에 존재한다는 사실과 과학적으로 확정됐다는 판단을 구분한다.
2. 영양소 추천과 특정 제품 추천을 분리한다.
3. 금기, 약물, 질환, 임신, 알레르기와 중복 섭취를 먼저 확인한다.
4. 고객 문구와 제품 광고 문구는 별도 규제·전문가 검수를 거친다.
5. 결제, 유지율, 행동 변화와 ODM 수익성은 실제 사용자 데이터로 검증한다.
