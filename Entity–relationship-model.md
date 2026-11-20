## Entity–relationship model · Partner

```mermaid
   erDiagram
    PARTNER |o--o{ INVESTMENT : finances
    PARTNER |o--o{ SIMULATION : save
    PARTNER |o--o{ REFERRAL : refer
    INVESTMENT |o--o{ PAYMENTS : mantains
    INVESTMENT |o--o| REFERRAL : mantains
    PARTNER {
        UUID id_bp
        UUID id_bp_referral(FK)
        bool is_master
    }
    SIMULATION {
        UUID id_simulation
        UUID id_bp(FK)
        int in_amount
        date dt_created
    }
    INVESTMENT {
        UUID id_investment
        UUID id_bp(FK)
        UUID id_bp_referral(FK)
        UUID id_mbp(FK)
        int in_amount    
    }
    REFERRAL {
        UUID id_referral
        UUID id_bp(FK)
        string st_email
        date dt_sent
        date dt_accepted
        date dt_canceled
    }
    PAYMENTS {
        UUID id_payments
        UUID id_investment(FK)
        int int_amount
    }
```
