class TimeMap:

    def __init__(self):
        self.dictionary = {}

    def set(self, key: str, value: str, timestamp: int) -> None:
        if(self.dictionary.get(key) != None):
            self.dictionary.get(key).update({timestamp: value})
        else: 
            self.dictionary.update({key: {timestamp: value}})

    def get(self, key: str, timestamp: int) -> str:
        if self.dictionary.get(key) == None:
            return ""

        if self.dictionary[key].get(timestamp) != None:
            return self.dictionary[key][timestamp]
        else:
            tsList = self.dictionary[key].keys()
            prev = None
            for ts in tsList:
                if ts >= timestamp:
                    break
                else:
                    prev = ts

            if (prev == None): return ""
            else: return self.dictionary[key][prev]
        
