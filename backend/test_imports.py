import sys
print("A: Importing session...")
sys.stdout.flush()

import backend.app.db.session
print("B: Session imported successfully!")
sys.stdout.flush()

print("C: Importing seed_data...")
sys.stdout.flush()
import backend.app.db.seed_data
print("D: Seed data imported successfully!")
sys.stdout.flush()
