#!/usr/bin/env python3
"""Simple pagination helper.

This module provides a function to calculate the start and end indexes
for a given page and page size.
"""


def index_range(page: int, page_size: int) -> tuple[int, int]:
    """Return the start and end indexes for a pagination page.

    Args:
        page: The current page number (1-indexed).
        page_size: The number of items per page.

    Returns:
        A tuple containing the start index and the end index.
    """
    start_index = (page - 1) * page_size
    end_index = start_index + page_size

    return (start_index, end_index)
