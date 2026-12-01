#!/usr/bin/env python3
"""Deletion-resilient hypermedia pagination
"""

import csv
import math
from typing import List, Dict


class Server:
    """Server class to paginate a database of popular baby names.
    """
    DATA_FILE = "Popular_Baby_Names.csv"

    def __init__(self):
        """Initialize the Server with empty cached datasets."""
        self.__dataset = None
        self.__indexed_dataset = None

    def dataset(self) -> List[List]:
        """Cached dataset
        """
        if self.__dataset is None:
            with open(self.DATA_FILE) as f:
                reader = csv.reader(f)
                dataset = [row for row in reader]
            self.__dataset = dataset[1:]

        return self.__dataset

    def indexed_dataset(self) -> Dict[int, List]:
        """Dataset indexed by sorting position, starting at 0
        """
        if self.__indexed_dataset is None:
            dataset = self.dataset()
            truncated_dataset = dataset[:1000]
            self.__indexed_dataset = {
                i: dataset[i] for i in range(len(dataset))
            }
        return self.__indexed_dataset

    def get_hyper_index(
        self,
        index: int = None,
        page_size: int = 10
    ) -> Dict:
        """Return a deletion-resilient hypermedia page.

        Args:
            index: The starting index to query. Defaults to None.
            page_size: The number of items per page. Defaults to 10.

        Returns:
            A dictionary containing the current index, the next index,
            the page size, and the data page.
        """
        assert index is not None
        assert isinstance(index, int) and index >= 0
        assert isinstance(page_size, int) and page_size > 0

        indexed_dataset = self.indexed_dataset()
        dataset_keys = sorted(indexed_dataset.keys())

        assert index < dataset_keys[-1] + page_size

        data = []
        current_index = None

        for key in dataset_keys:
            if key >= index:
                current_index = key
                break

        if current_index is None:
            return {
                "index": index,
                "next_index": None,
                "page_size": page_size,
                "data": []
            }

        last_index = current_index

        for key in dataset_keys:
            if key >= current_index and len(data) < page_size:
                data.append(indexed_dataset[key])
                last_index = key

        next_index = None

        for key in dataset_keys:
            if key > last_index:
                next_index = key
                break

        return {
            "index": current_index,
            "next_index": next_index,
            "page_size": page_size,
            "data": data
        }
