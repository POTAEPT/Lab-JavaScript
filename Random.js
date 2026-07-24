function GroupRandom(studentsList, groupSize){

            let shuffled = [...students];

            for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; 
          }

          const numGroups = Math.floor(shuffled.length / groupSize);

          const remainder = shuffled.length % groupSize;
          const result = [];
          let currentIndex = 0; 

          for (let i = 0; i < numGroups; i++) {
            const currentGroupSize = groupSize + (i < remainder ? 1 : 0);
            const group = shuffled.slice(currentIndex, currentIndex + currentGroupSize);
            result.push(group);
            currentIndex += currentGroupSize;
          }
      
          return result;
        }

        const students = [
          "682110160", "682110161", "682110164", "682110168", "682110170",
          "682110175", "682110179", "682110181", "682110182", "682110183",
          "682110186", "682110188", "682110189", "682110192", "682110193",
          "682110194", "682110195", "682110197", "682110200", "682110201"
        ];

        const randomGroups = GroupRandom(students, 3);
        console.log(randomGroups);