# Haven Lane: Java full stack, from scratch

Haven Lane is a local practice project: browse and filter fictional Indore properties and add, edit, or delete listings. It is not a public real estate platform. Do not deploy it publicly as-is: the local edit/delete features have no login.

## Step 1: Apne Windows computer par Java check karo

1. ZIP ko Downloads mein right-click → Extract All. VS Code → File → Open Folder → **Haven-Lane-Java**. Folder ke andar `pom.xml` dikhna chahiye.
2. VS Code → Terminal → New Terminal. PowerShell mein `java -version` aur `javac -version` run karo. Project ko JDK 17 ya newer chahiye; JDK 21 achha default hai.
3. Abhi Java version check karo. Ye command kuch install ya change nahi karti.

## Step 2: App chalao

1. Project folder ke PowerShell terminal mein `.\mvnw.cmd spring-boot:run` chalao. Maven Wrapper project ke saath hai; Maven separately install nahi karna.
2. Pehli run par internet chahiye, kyunki wrapper Maven aur project libraries download karega.
3. Browser mein `http://localhost:8080` kholo. `index.html` ko double-click mat karo; is project ko Java server chahiye.
4. “Add a listing” se ek demo property add karo. Page refresh karke dekho: H2 database mein saved listing gayab nahi honi chahiye. App band karne ke liye terminal mein Ctrl+C.
5. Tests ke liye `.\mvnw.cmd test`. Test database alag hai, tumhari demo listings par asar nahi hoga.

## Kaunsi file kya karti hai?

```text
Haven-Lane-Java/
├── pom.xml                  Java/Maven dependencies
├── mvnw.cmd                 Windows Maven wrapper
├── START-HERE.md
└── src/
    ├── main/
    │   ├── java/com/palak/havenlane/
    │   │   ├── HavenLaneApplication.java    App start + sample rows
    │   │   ├── PropertyListing.java      Database row ki Java class
    │   │   ├── PropertyType.java         Allowed property types
    │   │   ├── PropertyForm.java         Form validation rules
    │   │   ├── PropertyRepository.java   Database read/write
    │   │   ├── PropertyService.java      Listing logic
    │   │   └── PropertyController.java   Browser ki API requests receive karta hai
    │   └── resources/
    │       ├── application.properties    Local H2 settings
    │       ├── application-mysql.properties
    │       └── static/
    │           ├── index.html            Page + forms
    │           ├── style.css             Design
    │           └── app.js                Buttons aur API calls
    └── test/                             Java integration tests
```

Scratch se rebuild ka order: Maven project → `HavenLaneApplication.java` → entity, enum, form → repository → service → controller → HTML, CSS, JS → tests. ZIP mein ye files ready hain; sab ek saath samajhna zaroori nahi.

## Pehla flow samjho

Browser ka form → `app.js` → `POST /api/properties` → controller → service → repository → database. Save hone ke baad frontend list dobara load karta hai. Yahi is project ko HTML-only demo se **full stack** banata hai.

| Action | API |
|---|---|
| List/filter | GET /api/properties |
| Read one | GET /api/properties/{id} |
| Add | POST /api/properties |
| Edit | PUT /api/properties/{id} |
| Delete | DELETE /api/properties/{id} |

## MySQL optional hai

Pehle included H2 profile se app run karo. Uske baad MySQL mein `havenlane` database aur ek dedicated local user banao. PowerShell mein `DB_USER` aur `DB_PASSWORD` environment variables apne locally configured values se set karo. Credentials ko GitHub par commit mat karo. Agar database name ya port alag hai toh `DB_URL` bhi set karo. Fir `.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=mysql"` chalao. Demo schema app khud banata hai. Ye MySQL setup optional hai; version 1 ke liye zaroori nahi.

Spring Boot requirements: https://docs.spring.io/spring-boot/3.5/system-requirements.html

