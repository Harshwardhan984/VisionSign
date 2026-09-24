import logging
from app.core.database import SessionLocal, Base, engine
from app.learning.models import Unit, Lesson, Sign

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("visionsign.seed")

SEED_DATA = [
    {
        "unit": {
            "title": "Unit 1: Basic Greetings",
            "description": "Master essential American Sign Language greetings and polite expressions.",
            "order": 1,
            "icon": "hand-wave"
        },
        "lessons": [
            {
                "title": "Hello",
                "description": "Learn the standard ASL sign for Hello.",
                "order": 1,
                "xp_reward": 10,
                "signs": [
                    {
                        "label": "HELLO",
                        "description": "Touch fingertips to temple and move palm outward in a friendly salute.",
                        "media_url": "https://assets.visionsign.app/signs/hello.mp4",
                        "difficulty": "easy"
                    }
                ]
            },
            {
                "title": "Thank You",
                "description": "Learn how to express gratitude in ASL.",
                "order": 2,
                "xp_reward": 15,
                "signs": [
                    {
                        "label": "THANK_YOU",
                        "description": "Touch fingers of dominant hand to chin, then extend hand outward towards person.",
                        "media_url": "https://assets.visionsign.app/signs/thank_you.mp4",
                        "difficulty": "easy"
                    }
                ]
            },
            {
                "title": "Yes & No",
                "description": "Learn simple affirmative and negative responses.",
                "order": 3,
                "xp_reward": 15,
                "signs": [
                    {
                        "label": "YES",
                        "description": "Make an S-hand (fist) and nod it up and down like a head nodding.",
                        "media_url": "https://assets.visionsign.app/signs/yes.mp4",
                        "difficulty": "easy"
                    },
                    {
                        "label": "NO",
                        "description": "Snap index finger and middle finger down to meet thumb.",
                        "media_url": "https://assets.visionsign.app/signs/no.mp4",
                        "difficulty": "easy"
                    }
                ]
            },
            {
                "title": "Please",
                "description": "Learn to ask politely using the sign for Please.",
                "order": 4,
                "xp_reward": 15,
                "signs": [
                    {
                        "label": "PLEASE",
                        "description": "Place flat dominant palm on chest and make circular motions.",
                        "media_url": "https://assets.visionsign.app/signs/please.mp4",
                        "difficulty": "easy"
                    }
                ]
            },
            {
                "title": "Unit 1 Review",
                "description": "Comprehensive practice for all basic greetings.",
                "order": 5,
                "xp_reward": 25,
                "signs": [
                    {
                        "label": "HELLO",
                        "description": "Review: Hello gesture",
                        "media_url": "https://assets.visionsign.app/signs/hello.mp4",
                        "difficulty": "easy"
                    }
                ]
            }
        ]
    },
    {
        "unit": {
            "title": "Unit 2: Daily Expressions",
            "description": "Expand your vocabulary with everyday expressions and courtesy phrases.",
            "order": 2,
            "icon": "sun"
        },
        "lessons": [
            {
                "title": "Good Morning",
                "description": "Learn the morning greeting phrase in ASL.",
                "order": 1,
                "xp_reward": 15,
                "signs": [
                    {
                        "label": "GOOD_MORNING",
                        "description": "Sign GOOD (chin to hand) followed by MORNING (arm rising up).",
                        "media_url": "https://assets.visionsign.app/signs/good_morning.mp4",
                        "difficulty": "medium"
                    }
                ]
            },
            {
                "title": "Good Night",
                "description": "Learn how to wish someone a good night.",
                "order": 2,
                "xp_reward": 15,
                "signs": [
                    {
                        "label": "GOOD_NIGHT",
                        "description": "Sign GOOD followed by NIGHT (dominant hand curving over non-dominant arm).",
                        "media_url": "https://assets.visionsign.app/signs/good_night.mp4",
                        "difficulty": "medium"
                    }
                ]
            },
            {
                "title": "Sorry",
                "description": "Learn the sign for apology and regret.",
                "order": 3,
                "xp_reward": 15,
                "signs": [
                    {
                        "label": "SORRY",
                        "description": "Make an A-fist and rub it in circles over chest.",
                        "media_url": "https://assets.visionsign.app/signs/sorry.mp4",
                        "difficulty": "easy"
                    }
                ]
            },
            {
                "title": "Help",
                "description": "Learn to ask for or offer help.",
                "order": 4,
                "xp_reward": 15,
                "signs": [
                    {
                        "label": "HELP",
                        "description": "Place dominant thumb-up fist on flat non-dominant palm and lift both up.",
                        "media_url": "https://assets.visionsign.app/signs/help.mp4",
                        "difficulty": "medium"
                    }
                ]
            },
            {
                "title": "Welcome",
                "description": "Learn how to welcome someone in ASL.",
                "order": 5,
                "xp_reward": 20,
                "signs": [
                    {
                        "label": "WELCOME",
                        "description": "Sweep flat palm towards torso in a welcoming gesture.",
                        "media_url": "https://assets.visionsign.app/signs/welcome.mp4",
                        "difficulty": "easy"
                    }
                ]
            }
        ]
    },
    {
        "unit": {
            "title": "Unit 3: Essential Vocabulary",
            "description": "Learn fundamental signs for places, objects, and people.",
            "order": 3,
            "icon": "book"
        },
        "lessons": [
            {
                "title": "Food & Water",
                "description": "Learn signs for basic nourishment.",
                "order": 1,
                "xp_reward": 20,
                "signs": [
                    {
                        "label": "FOOD",
                        "description": "Tap squished fingertips against lips twice.",
                        "media_url": "https://assets.visionsign.app/signs/food.mp4",
                        "difficulty": "easy"
                    },
                    {
                        "label": "WATER",
                        "description": "Tap W-hand index finger against chin twice.",
                        "media_url": "https://assets.visionsign.app/signs/water.mp4",
                        "difficulty": "easy"
                    }
                ]
            },
            {
                "title": "Home & Family",
                "description": "Learn signs related to domestic life.",
                "order": 2,
                "xp_reward": 20,
                "signs": [
                    {
                        "label": "HOME",
                        "description": "Touch flat O-hand to cheek then move to jaw line.",
                        "media_url": "https://assets.visionsign.app/signs/home.mp4",
                        "difficulty": "easy"
                    }
                ]
            },
            {
                "title": "School & Learning",
                "description": "Learn educational ASL signs.",
                "order": 3,
                "xp_reward": 20,
                "signs": [
                    {
                        "label": "SCHOOL",
                        "description": "Clap flat hands horizontally twice.",
                        "media_url": "https://assets.visionsign.app/signs/school.mp4",
                        "difficulty": "medium"
                    }
                ]
            },
            {
                "title": "Friend & People",
                "description": "Learn how to sign relationship terms.",
                "order": 4,
                "xp_reward": 20,
                "signs": [
                    {
                        "label": "FRIEND",
                        "description": "Hook index fingers together back and forth.",
                        "media_url": "https://assets.visionsign.app/signs/friend.mp4",
                        "difficulty": "medium"
                    }
                ]
            },
            {
                "title": "Mastery Challenge",
                "description": "Final review testing all learned ASL signs.",
                "order": 5,
                "xp_reward": 50,
                "signs": [
                    {
                        "label": "FRIEND",
                        "description": "Final challenge sign",
                        "media_url": "https://assets.visionsign.app/signs/friend.mp4",
                        "difficulty": "hard"
                    }
                ]
            }
        ]
    }
]

def seed_database():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        existing_units = db.query(Unit).count()
        if existing_units > 0:
            logger.info("Database already seeded. Skipping.")
            return

        logger.info("Seeding database with default Units, Lessons, and Signs...")
        for u_data in SEED_DATA:
            unit = Unit(
                title=u_data["unit"]["title"],
                description=u_data["unit"]["description"],
                order=u_data["unit"]["order"],
                icon=u_data["unit"]["icon"]
            )
            db.add(unit)
            db.flush()

            for l_data in u_data["lessons"]:
                lesson = Lesson(
                    unit_id=unit.id,
                    title=l_data["title"],
                    description=l_data["description"],
                    order=l_data["order"],
                    xp_reward=l_data["xp_reward"]
                )
                db.add(lesson)
                db.flush()

                for s_data in l_data["signs"]:
                    sign = Sign(
                        lesson_id=lesson.id,
                        label=s_data["label"],
                        description=s_data["description"],
                        media_url=s_data["media_url"],
                        difficulty=s_data["difficulty"]
                    )
                    db.add(sign)

        db.commit()
        logger.info("Database successfully seeded!")
    except Exception as e:
        db.rollback()
        logger.error(f"Error seeding database: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()
