#!/usr/bin/env python3
"""Returns schools having a specific topic."""


def schools_by_topic(mongo_collection, topic):
    """Return schools whose topics list contains the given topic.

    Args:
        mongo_collection: pymongo collection object.
        topic (str): topic to search for.

    Returns:
        list: matching school documents.
    """
    return list(mongo_collection.find({"topics": topic}))
