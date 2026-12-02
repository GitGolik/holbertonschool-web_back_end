#!/usr/bin/env python3
"""Lists all documents in a MongoDB collection."""

def list_all(mongo_collection):
    """Return a list of all documents in mongo_collection.

    Args:
        mongo_collection: pymongo collection object.

    Returns:
        list: all documents, or an empty list if none.
    """
    return list(mongo_collection.find())
