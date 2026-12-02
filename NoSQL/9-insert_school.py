#!/usr/bin/env python3
"""Inserts a new document in a MongoDB collection."""


def insert_school(mongo_collection, **kwargs):
    """Insert a new document in mongo_collection based on kwargs.

    Args:
        mongo_collection: pymongo collection object.
        **kwargs: fields and values of the new document.

    Returns:
        The _id of the inserted document.
    """
    return mongo_collection.insert_one(kwargs).inserted_id
