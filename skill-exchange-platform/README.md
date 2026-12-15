# Skill Exchange Platform - Backend (Phase 1)

Spring Boot 3 + Java 17 + Spring Security (JWT) + Spring Data JPA (H2 by default, MySQL optional).

## Run
```bash
mvn spring-boot:run          # or open in IntelliJ / STS / VS Code and run SkillExchangeApplication
```
- API: http://localhost:8080
- H2 console: http://localhost:8080/h2-console  (JDBC URL `jdbc:h2:file:./data/skillexchange`, user `sa`, empty password)
- To use MySQL, edit `application.properties` (the commented block).

## Seeded accounts (first run)
| Email | Password | Role |
|---|---|---|
| admin@skillswap.com | Admin@123 | ADMIN |
| alice@demo.com | Demo@123 | USER (teaches Java, wants Guitar) |
| bob@demo.com | Demo@123 | USER (teaches Guitar, wants Java) |
| carol@demo.com | Demo@123 | USER (teaches Photography/Spanish, wants Java) |

## Core idea
Users list skills they can **OFFER** (teach) and skills they **WANT** (learn). The platform matches people
whose offers/wants line up, lets them send an **exchange request**, chat, mark it complete and **review** each other.

Exchange lifecycle: `PENDING -> ACCEPTED -> COMPLETED`, or `REJECTED` (provider) / `CANCELLED` (requester).

## Endpoints (all JSON; send `Authorization: Bearer <token>` unless marked public)
| Method | Path | Notes |
|---|---|---|
| POST | /api/auth/register | public |
| POST | /api/auth/login | public, returns token + user |
| GET | /api/users/me | my profile |
| PUT | /api/users/me | update name / bio / location |
| GET | /api/users/{id} | public profile with offered + wanted skills |
| GET | /api/users/{id}/reviews | reviews received |
| GET | /api/users/search?skill=java | find teachers by skill name |
| GET | /api/skills?category=&q= | public catalogue |
| GET | /api/skills/categories | public |
| POST | /api/skills | add a new skill to the catalogue |
| DELETE | /api/skills/{id} | ADMIN only |
| POST | /api/user-skills | add skill to my profile (type OFFERED/WANTED) |
| GET | /api/user-skills?type= | my skills |
| DELETE | /api/user-skills/{id} | remove my entry |
| GET | /api/matches | suggested swap partners (mutual first) |
| POST | /api/exchanges | create request |
| GET | /api/exchanges?box=all/sent/received&status= | my exchanges |
| GET | /api/exchanges/{id} | participants only |
| PUT | /api/exchanges/{id}/accept | provider |
| PUT | /api/exchanges/{id}/reject | provider |
| PUT | /api/exchanges/{id}/cancel | requester |
| PUT | /api/exchanges/{id}/complete | either participant |
| GET/POST | /api/exchanges/{id}/messages | chat, participants only |
| POST | /api/exchanges/{id}/reviews | after COMPLETED, once per person |
| GET | /api/dashboard | counts for the home screen |

Errors share one shape: `{ timestamp, status, error, message, fieldErrors }`.

## Package layout
```
config/      SecurityConfig, DataSeeder
controller/  REST controllers
dto/         request / response records
entity/      JPA entities + enums
exception/   custom exceptions + GlobalExceptionHandler
repository/  Spring Data repositories
security/    JwtService, JwtAuthFilter, UserDetailsServiceImpl, CurrentUser
service/     business logic + DtoMapper
```
