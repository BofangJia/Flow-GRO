/* Written by tools/build_assets.py: per setting (single-task policies, one multi-task policy) and task, the
   success rate (%) of each method from Table II (for the multi-task policy, its average over the four tasks),
   the outcome of the episode shown, and the time (s) at which it ends in its clip. */
window.FLOWGRO_ROLLOUTS = {
 "single": [
  {
   "task": "Task 1",
   "slug": "t1",
   "title": "Place the two screws into the largest compartment",
   "clips": {
    "adapter": {
     "rate": 23.3,
     "outcome": "failure",
     "end": 17.37
    },
    "pi0": {
     "rate": 3.3,
     "outcome": "failure",
     "end": 18.37
    },
    "pi05": {
     "rate": 13.3,
     "outcome": "failure",
     "end": 18.6
    },
    "flowgro": {
     "rate": 51.7,
     "outcome": "success",
     "end": 9.63
    }
   }
  },
  {
   "task": "Task 2",
   "slug": "t2",
   "title": "Place the two breads on the plate",
   "clips": {
    "adapter": {
     "rate": 43.3,
     "outcome": "failure",
     "end": 13.03
    },
    "pi0": {
     "rate": 8.3,
     "outcome": "failure",
     "end": 18.77
    },
    "pi05": {
     "rate": 46.7,
     "outcome": "failure",
     "end": 16.13
    },
    "flowgro": {
     "rate": 65.0,
     "outcome": "success",
     "end": 9.03
    }
   }
  },
  {
   "task": "Task 3",
   "slug": "t3",
   "title": "Place the two test tubes into the rack",
   "clips": {
    "adapter": {
     "rate": 38.3,
     "outcome": "success",
     "end": 13.17
    },
    "pi0": {
     "rate": 1.7,
     "outcome": "failure",
     "end": 17.2
    },
    "pi05": {
     "rate": 3.3,
     "outcome": "failure",
     "end": 15.33
    },
    "flowgro": {
     "rate": 46.7,
     "outcome": "success",
     "end": 10.63
    }
   }
  },
  {
   "task": "Task 4",
   "slug": "t4",
   "title": "Close the green drawer and open the white drawer",
   "clips": {
    "adapter": {
     "rate": 48.3,
     "outcome": "failure",
     "end": 9.73
    },
    "pi0": {
     "rate": 10.0,
     "outcome": "failure",
     "end": 16.73
    },
    "pi05": {
     "rate": 16.7,
     "outcome": "failure",
     "end": 12.53
    },
    "flowgro": {
     "rate": 93.3,
     "outcome": "success",
     "end": 10.73
    }
   }
  }
 ],
 "multi": [
  {
   "task": "Task 1",
   "slug": "t1",
   "title": "Place the two screws into the largest compartment",
   "clips": {
    "adapter": {
     "rate": 5.0,
     "outcome": "failure",
     "end": 12.77
    },
    "pi0": {
     "rate": 23.3,
     "outcome": "failure",
     "end": 16.97
    },
    "pi05": {
     "rate": 24.2,
     "outcome": "failure",
     "end": 16.6
    },
    "flowgro": {
     "rate": 38.3,
     "outcome": "success",
     "end": 10.83
    }
   }
  },
  {
   "task": "Task 2",
   "slug": "t2",
   "title": "Place the two breads on the plate",
   "clips": {
    "adapter": {
     "rate": 5.0,
     "outcome": "failure",
     "end": 18.77
    },
    "pi0": {
     "rate": 23.3,
     "outcome": "failure",
     "end": 18.77
    },
    "pi05": {
     "rate": 24.2,
     "outcome": "failure",
     "end": 18.47
    },
    "flowgro": {
     "rate": 38.3,
     "outcome": "success",
     "end": 11.87
    }
   }
  },
  {
   "task": "Task 3",
   "slug": "t3",
   "title": "Place the two test tubes into the rack",
   "clips": {
    "adapter": {
     "rate": 5.0,
     "outcome": "failure",
     "end": 12.17
    },
    "pi0": {
     "rate": 23.3,
     "outcome": "failure",
     "end": 14.63
    },
    "pi05": {
     "rate": 24.2,
     "outcome": "failure",
     "end": 9.67
    },
    "flowgro": {
     "rate": 38.3,
     "outcome": "success",
     "end": 7.67
    }
   }
  },
  {
   "task": "Task 4",
   "slug": "t4",
   "title": "Close the green drawer and open the white drawer",
   "clips": {
    "adapter": {
     "rate": 5.0,
     "outcome": "failure",
     "end": 13.53
    },
    "pi0": {
     "rate": 23.3,
     "outcome": "failure",
     "end": 10.73
    },
    "pi05": {
     "rate": 24.2,
     "outcome": "failure",
     "end": 10.97
    },
    "flowgro": {
     "rate": 38.3,
     "outcome": "success",
     "end": 9.27
    }
   }
  }
 ]
};
