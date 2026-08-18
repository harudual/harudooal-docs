---
title: HBTI 지식 지도
aliases: [HBTI 전체 구조]
tags: [hbti, wiki/map, public]
implementation_status: implemented
artifact_status: public-navigation
runtime_status: documentation
last_verified: 2026-08-18
publish: true
permalink: "guide/map"
# graph-meta:start
graph_node_id: "document:가이드/HBTI 지도.md"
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

# HBTI 지식 지도

하루두알의 HBTI 정의, 유형, 개인화, 영양제 평가, 연구와 사업 적용 문서를 한눈에 찾기 위한 공개 안내도다.

```mermaid
flowchart LR
    A[HBTI] --> M[측정과 결과]
    A --> B[유형 이해]
    A --> C[개인화]
    A --> R[추후 계획]
    C --> D[영양제 평가]
    B --> E[연구와 검증]
    D --> E
    E --> F[사업 적용]
```

## 주요 영역

| 영역 | 확인할 내용 | 시작 문서 |
|---|---|---|
| HBTI | 정의, 네 축, 해석 경계 | [HBTI 소개](../HBTI/소개.md) |
| 측정과 결과 | 48문항, 유형 접힘, 결과 읽기, 재측정 | [측정과 결과](../HBTI/측정과%20결과.md) |
| 추후 계획 | 시스템·개인화·결과 화면의 앞으로 칸 | [추후 계획](../HBTI/추후%20계획.md) |
| 16가지 유형 | 유형별 생활 패턴, 식품, 영양소 | [유형 안내](../유형/유형%20안내.md) |
| 개인화 | 문항과 유형을 함께 사용하는 결과 구성 | [개인화 안내](../개인화/개인화%20소개.md) |
| 영양제 평가 | 제품과 사용자 간 적합성 판단 기준 | [영양제 평가](../영양제/영양제%20평가.md) |
| 연구 | 국가조사 대조와 정량화 계획 | [연구 계획](../연구/연구%20소개.md) |
| 사업화 | DB 사실을 서비스에 적용하는 조건 | [사업화 안내](../사업화/사업화%20소개.md) |
| 근거 경계 | 현재 확인 가능한 내용과 제한 | [근거와 한계](근거와%20한계.md) |
| 데이터 모델 | 차원·문항·유형·건강고민·영양소가 이어지는 방식 | [데이터 모델](데이터%20모델.md) |

## 읽는 순서

1. HBTI의 목적과 의료적 진단이 아닌 범위를 확인한다.
2. 16가지 유형 중 관심 유형의 설명을 읽는다.
3. 개인화 문서에서 유형과 개별 응답이 어떻게 분리되는지 확인한다.
4. 영양제 평가와 사업화 문서에서 추천 전 필요한 근거·안전 검증을 확인한다.

> [!important] 해석 원칙
> 유형은 사용자를 고정적으로 단정하는 진단명이 아니다. 실제 개인화는 유형 결과와 개별 문항 응답, 안전 정보, 추가 데이터의 확인 수준을 구분해 제공해야 한다.
