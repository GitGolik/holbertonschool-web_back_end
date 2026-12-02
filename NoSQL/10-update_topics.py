#!/usr/bin/env python3
"""Changes all topics of school documents based on their name."""


def update_topics(mongo_collection, name, topics):
    """Change all topics of documents matching the given school name.

    Args:
        mongo_collection: pymongo collection object.
        name (str): school name to update.
        topics (list): list of topics to set.

    Returns:
        None.
    """
    mongo_collection.update_many(
        {"name": name},
        {"$set": {"topics": topics}}
    )
