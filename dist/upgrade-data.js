'use strict';
// Original exercises, independent from linked official mock materials.
const officialResources=[
{title:'IELTS.org · Academic Sample Test',kind:'Đề mẫu chính thức',desc:'Các dạng câu hỏi, đáp án mẫu và tài liệu luyện 4 kỹ năng.',url:'https://www.ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test',tags:'Listening Reading Writing Speaking Academic'},
{title:'British Council · IELTS Academic',kind:'Thi thử miễn phí',desc:'Đề luyện theo kỹ năng, đáp án và hướng dẫn làm bài.',url:'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic',tags:'Listening Reading Writing Speaking Academic'},
{title:'IDP IELTS · Practice Tests',kind:'Thi thử miễn phí',desc:'Bài thực hành Academic và tài liệu chuẩn bị thi IELTS.',url:'https://ielts.idp.com/prepare/practice-tests/',tags:'Listening Reading Writing Speaking Academic'},
{title:'IELTS.org · Band descriptors & scoring',kind:'Tiêu chí chấm',desc:'Cách tính band, thang điểm và tiêu chí Writing/Speaking.',url:'https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail',tags:'Band Writing Speaking Listening Reading'},
{title:'British Council · LearnEnglish',kind:'Kiến thức nền',desc:'Ngữ pháp, từ vựng và kỹ năng theo CEFR A1–B2.',url:'https://learnenglish.britishcouncil.org/free-resources',tags:'Grammar Vocabulary Listening Reading Writing Speaking'},
{title:'Cambridge Dictionary',kind:'Từ điển',desc:'IPA, phát âm Anh–Anh/Anh–Mỹ, từ loại và ví dụ.',url:'https://dictionary.cambridge.org/',tags:'Vocabulary Grammar'},
{title:'IDP IELTS · Tài liệu tiếng Việt',kind:'Hướng dẫn',desc:'Thông tin thi, bài hướng dẫn và tài liệu chuẩn bị dành cho người Việt.',url:'https://ielts.idp.com/prepare/vi-vn',tags:'IELTS Việt Nam'},
];
const grammarVideos=[
[['Cách đặt câu trong tiếng Anh đơn giản và dễ nhớ','jfK_4mnl7FQ','Bài giảng tiếng Việt'],['Động từ và cách chia động từ','cYVbY3xFP7s','Ms Hoa Giao Tiếp']],
[['Thì hiện tại đơn – công thức, cách dùng','nUSNYXcmaQk','IELTS Fighter'],['Thì hiện tại tiếp diễn – công thức & bài tập','-iI_mFL9Fhs','IELTS Fighter']],
[['Quá khứ đơn','fAM7RTCmYX0','IELTS Fighter'],['Quá khứ tiếp diễn','PQyUMPzjysc','IELTS Fighter']],
[['Thì hiện tại hoàn thành','n6ohnckOekk','IELTS Fighter']],
[['Danh từ và chữa bài tập','k2kI9uIB6ZI','IELTS Fighter'],['Mạo từ A, An, The','HRCWodkVnxU','Ms Hoa Giao Tiếp']],
[['Câu bị động và bài tập','DsXgyfcB77w','IELTS Fighter']],
[['Câu điều kiện','lzNx_2LRr60','IELTS Fighter'],['Mệnh đề quan hệ','U_XlKcOrGyQ','IELTS Fighter']],
[['Cách viết câu ghép và câu phức trong IELTS Writing','FBKPl0_Zyoo','IELTS TUTOR'],['Mệnh đề quan hệ và giải bài tập','U_XlKcOrGyQ','IELTS Fighter']]
];
function makeQ(prompt,good,bad,topic,why){let options=[good,...bad],shift=Array.from(prompt).reduce((n,c)=>n+c.charCodeAt(0),0)%options.length;options=options.slice(shift).concat(options.slice(0,shift));return q(prompt,options,options.indexOf(good),topic,why)}
const Q=makeQ;
const grammarExtra=[
[
Q('My brother ___ a designer.','is',['are','am','be'],'Be & chủ vị','My brother là chủ ngữ số ít: is.'),
Q('Choose a complete sentence.','The students draw every day.',['The students every day.','Draws every day.','The students drawing.'],'Cấu trúc câu','Câu hoàn chỉnh có chủ ngữ The students và động từ draw.'),
Q('There ___ three chairs in the room.','are',['is','am','be'],'Hòa hợp chủ vị','Three chairs là số nhiều.'),
Q('These pictures ___ colourful.','are',['is','am','be'],'Be & chủ vị','These pictures là số nhiều.'),
Q('Which sentence has the correct word order?','She reads books at night.',['Reads she books at night.','She books reads at night.','At night reads books she.'],'Trật tự câu','S + V + O + cụm chỉ thời gian.'),
Q('My sister and I ___ ready.','are',['is','am','be'],'Hòa hợp chủ vị','Chủ ngữ ghép my sister and I tương đương we.')
],[
Q('He usually ___ to college by bus.','goes',['go','is going','going'],'Hiện tại đơn','He + động từ thêm -es khi nói thói quen.'),
Q('Look! The children ___ in the park.','are playing',['play yesterday','is playing','plays'],'Hiện tại tiếp diễn','Look! chỉ hành động đang diễn ra: are + V-ing.'),
Q('I ___ coffee every morning.','drink',['am drink','drinks','drinking'],'Hiện tại đơn','Thói quen với I dùng động từ nguyên mẫu.'),
Q('My tutor ___ feedback every Friday.','gives',['give','giving','is give'],'Hiện tại đơn','My tutor là ngôi thứ ba số ít.'),
Q('Please be quiet. I ___ for my exam.','am studying',['study yesterday','studies','am study'],'Hiện tại tiếp diễn','Hành động đang diễn ra: am studying.'),
Q('Water ___ at 100°C at normal pressure.','boils',['boil','is boil','boiling'],'Hiện tại đơn','Sự thật chung: hiện tại đơn.')
],[
Q('I ___ a new book yesterday.','bought',['buy','have buy','am buying'],'Quá khứ đơn','Yesterday chỉ thời gian đã kết thúc. Buy → bought.'),
Q('At 8 p.m. last night, we ___ dinner.','were having',['are having','had have','was having'],'Quá khứ tiếp diễn','Hành động đang diễn ra tại thời điểm quá khứ. We + were.'),
Q('She did not ___ the email.','send',['sent','sends','sending'],'Quá khứ đơn','Sau did not dùng động từ nguyên mẫu.'),
Q('They ___ the exhibition last weekend.','visited',['visit','has visited','visiting'],'Quá khứ đơn','Last weekend → quá khứ đơn.'),
Q('While I ___, the phone rang.','was cooking',['cook','am cooking','were cooking'],'Quá khứ tiếp diễn','Hành động nền đang diễn ra: was cooking.'),
Q('Did you ___ the lesson yesterday?','understand',['understood','understands','understanding'],'Quá khứ đơn','Did + chủ ngữ + động từ nguyên mẫu.')
],[
Q('I have studied English ___ two years.','for',['since','at','from'],'Hiện tại hoàn thành','For + khoảng thời gian.'),
Q('She ___ already finished the task.','has',['have','had been','is'],'Hiện tại hoàn thành','She + has + V3.'),
Q('We ___ here since Monday.','have been',['are since','was','has been'],'Hiện tại hoàn thành','Since + mốc thời gian, we have been.'),
Q('He has never ___ to Japan.','been',['be','went','go'],'Hiện tại hoàn thành','Has + V3; be → been.'),
Q('I have known her ___ 2022.','since',['for','during','at'],'Hiện tại hoàn thành','Since + năm/mốc thời gian.'),
Q('They ___ the work yesterday.','completed',['have complete','have completed yesterday','completing'],'Quá khứ đơn vs hoàn thành','Yesterday là mốc quá khứ kết thúc → past simple.')
],[
Q('She gave me ___ useful advice.','some',['an','many','a few'],'Danh từ không đếm được','Advice không đếm được; some advice.'),
Q('I saw ___ orange on the table.','an',['a','many','no article'],'Mạo từ','Orange bắt đầu bằng âm nguyên âm.'),
Q('How ___ students are in your class?','many',['much','little','any of'],'Lượng từ','Many + danh từ đếm được số nhiều.'),
Q('He is ___ university student.','a',['an','many','some'],'Mạo từ','University bắt đầu bằng âm /j/ → a.'),
Q('There is not ___ water left.','much',['many','a few','several'],'Lượng từ','Water không đếm được → much.'),
Q('The report contains useful ___.','information',['informations','an information','many information'],'Danh từ không đếm được','Information không thêm -s.')
],[
Q('The letters ___ every morning.','are delivered',['deliver','is delivered','are delivering'],'Bị động hiện tại','Are + V3 cho chủ ngữ số nhiều.'),
Q('The bridge ___ in 2018.','was built',['built','is building','has build'],'Bị động quá khứ','Was + built (V3) với in 2018.'),
Q('The results will ___ tomorrow.','be announced',['announce','announced','being announce'],'Bị động tương lai','Will be + V3.'),
Q('These photos ___ by a student yesterday.','were taken',['took','was taken','were taking'],'Bị động quá khứ','Photos số nhiều → were taken.'),
Q('Paper ___ from wood in many factories.','is made',['makes','is making','make'],'Bị động hiện tại','Paper chịu tác động → is made.'),
Q('The forms must ___ before Friday.','be submitted',['submit','submitted','be submit'],'Bị động với modal','Must + be + V3.')
],[
Q('If you practise regularly, you ___ better.','will get',['would get','got yesterday','getting'],'Điều kiện loại 1','If + hiện tại đơn, will + V.'),
Q('The person ___ helped me was kind.','who',['where','which','when'],'Mệnh đề quan hệ','Who dùng cho người.'),
Q('If I had a bigger room, I ___ an art studio.','would create',['will create','created yesterday','create tomorrow'],'Điều kiện loại 2','If + past simple, would + V.'),
Q('The book ___ I borrowed was excellent.','which',['where','who','when'],'Mệnh đề quan hệ','Which thay cho vật.'),
Q('If the bus is late, we ___ a taxi.','will take',['would took','took yesterday','taking'],'Điều kiện loại 1','Khả năng tương lai thật: will take.'),
Q('This is the school ___ I studied.','where',['which is','who','whose'],'Mệnh đề quan hệ','Where = at which, chỉ nơi chốn.')
],[
Q('___ it was raining, we went outside.','Although',['Because of','Despite of','In spite'],'Liên từ nhượng bộ','Although + mệnh đề có chủ ngữ và động từ.'),
Q('The class was cancelled ___ the teacher was ill.','because',['despite','because of','although of'],'Liên từ nguyên nhân','Because + mệnh đề.'),
Q('Choose the correct sentence.','Despite being tired, she finished her work.',['Despite she was tired, she finished.','Although being she tired, she finished.','Because of she tired, she finished.'],'Câu phức','Despite + danh từ hoặc V-ing.'),
Q('We took a bus ___ we could arrive on time.','so that',['despite','because of','although of'],'Mục đích','So that + mệnh đề chỉ mục đích.'),
Q('The course was difficult; ___, I enjoyed it.','however',['because','despite','although of'],'Liên kết ý','However nối hai ý tương phản.'),
Q('Students who read widely often ___ more vocabulary.','learn',['learns','learning','to learn'],'Câu phức & chủ vị','Chủ ngữ chính Students số nhiều → learn.')
]
];
const L=(audio,qs)=>({audio,qs});
const R=(passage,qs)=>({passage,qs});
const listeningExtra=[
[
L('Hello, this is Riverside Library. Your training session is on Wednesday, the eighteenth of March, at quarter past ten. Please use the entrance on King Street and meet in Room fourteen. Bring your membership card. The session costs six pounds, including materials.',[
Q('Which day is the session?','Wednesday',['Tuesday','Friday','Monday'],'Ngày, giờ','On Wednesday.'),
Q('What time does it begin?','10:15',['10:50','9:15','10:30'],'Số và giờ','Quarter past ten = 10:15.'),
Q('Which room?','14',['40','4','12'],'Số và địa điểm','Room fourteen.'),
Q('What must you bring?','Membership card',['Passport','Notebook','Lunch'],'Chi tiết','Bring your membership card.'),
Q('How much does it cost?','£6',['£16','£60','Free'],'Số và giá','Six pounds, including materials.')
]),
L('Good afternoon. The photography trip is now on Saturday, not Sunday. The coach leaves at twenty to nine from the museum entrance. Your ticket is twelve pounds. Please bring a bottle of water; lunch is included. Call zero two zero, seven one four, five six three, if you need assistance.',[
Q('When is the trip?','Saturday',['Sunday','Monday','Friday'],'Ngày, giờ','Now on Saturday, not Sunday.'),
Q('When does the coach leave?','8:40',['9:20','8:20','9:40'],'Số và giờ','Twenty to nine = 8:40.'),
Q('Where does the coach leave from?','Museum entrance',['Library','Station','Main school gate'],'Địa điểm','From the museum entrance.'),
Q('What does the ticket cost?','£12',['£20','£2','£15'],'Số và giá','Twelve pounds.'),
Q('What should visitors bring?','Water',['Lunch','Camera ticket','Passport'],'Chi tiết','Bring a bottle of water.')
])
],[
L('Our university recently opened a quiet study area. The aim is to give students a place to concentrate. Rather than providing computers, the room offers large desks and comfortable chairs. Students may book a desk online for up to two hours. The room is busiest just before exams. So far, users have welcomed the change.',[
Q('What is the main aim?','Provide a quiet place to study',['Sell computers','Offer group sports','Teach online classes'],'Ý chính','The aim is to give students a place to concentrate.'),
Q('What is provided?','Large desks',['Computers','Meals','Textbooks'],'Chi tiết','Large desks and comfortable chairs.'),
Q('What is the maximum booking?','Two hours',['One hour','Three hours','One day'],'Số và giờ','Up to two hours.'),
Q('When is it busiest?','Before exams',['During holidays','On the first day','At weekends'],'Chi tiết','Just before exams.'),
Q('How do students feel?','Positive',['Angry','Uncertain','Indifferent'],'Thái độ','Users have welcomed the change.')
]),
L('Today we will discuss a bicycle-sharing scheme. The town introduced it to reduce short car journeys. Bikes can be collected from stations near the train station and shopping centre. People pay a small fee through an app. In the first month, many rides took place at lunchtime. The council plans to add more stations next year if demand remains high.',[
Q('What is the scheme intended to reduce?','Short car journeys',['Train services','Bike use','Shopping costs'],'Ý chính','Reduce short car journeys.'),
Q('How do users pay?','Through an app',['In cash only','At the station office','By post'],'Chi tiết','A small fee through an app.'),
Q('When were many rides made?','Lunchtime',['Midnight','Early mornings','Only weekends'],'Chi tiết','Many rides took place at lunchtime.'),
Q('What may be added?','Stations',['Cars','Train lines','Shopping centres'],'Dự đoán','Plans to add more stations.'),
Q('What is the condition?','Demand stays high',['Prices rise','Rain stops','All bicycles are sold'],'Điều kiện','If demand remains high.')
])
],[
L('I booked a computer course that I thought began on the fifth, but the email confirmed the fifteenth. I originally wanted the morning group, yet it was full, so I chose the evening class. The teacher advised me to bring headphones, not a laptop, because computers are supplied. The regular price is eighty pounds, although I paid sixty with a student discount.',[
Q('When does the course start?','15th',['5th','50th','25th'],'Distractor','Email confirmed the fifteenth.'),
Q('Which class did the speaker choose?','Evening',['Morning','Afternoon','Weekend'],'Distractor','Morning was full; chose evening.'),
Q('What should she bring?','Headphones',['Laptop','Keyboard','Printer'],'Paraphrase','Computers are supplied, bring headphones.'),
Q('What did she pay?','£60',['£80','£16','£18'],'Distractor','Student discount reduced the price.'),
Q('Why did she not choose morning?','No places left',['It was expensive','It was cancelled','She disliked computers'],'Paraphrase','Full means no places available.')
]),
L('The art fair was going to be outdoors, but because strong winds are expected, it will take place in the sports hall. Exhibitors can set up from seven, though visitors are not admitted until nine. The organiser originally requested paper forms; now applications must be sent online. Drinks are free for exhibitors, but everyone needs to pay for food.',[
Q('Where is the fair now?','Sports hall',['Outdoor park','Library','Art school'],'Distractor','It will take place in the sports hall.'),
Q('When can visitors enter?','9:00',['7:00','8:00','10:00'],'Distractor','Visitors not admitted until nine.'),
Q('How should exhibitors apply?','Online',['Paper form','By phone','In person'],'Distractor','Applications must be sent online.'),
Q('What is free for exhibitors?','Drinks',['Food','Tickets for friends','All supplies'],'Chi tiết','Drinks are free.'),
Q('Why is the fair indoors?','Strong winds are forecast',['Heat','Rain has flooded the park','The hall is larger'],'Paraphrase','Strong winds are expected.')
])
],[
L('Urban trees provide benefits beyond their appearance. They cool streets by offering shade and releasing water vapour. They also reduce the speed of rainwater running off hard surfaces, which can ease pressure on drainage systems. However, trees require suitable soil and enough space. Planting the wrong species can damage pavement, so planners should choose species carefully.',[
Q('What is the talk mainly about?','Benefits and planning of urban trees',['How to cut trees','How to build pavements','History of farming'],'Ý chính','Benefits plus species selection.'),
Q('How do trees cool streets?','Shade and water vapour',['By absorbing noise','By blocking drains','By generating electricity'],'Chi tiết','Shade and releasing water vapour.'),
Q('What can trees slow?','Rainwater runoff',['Traffic lights','Wind speed only','Building construction'],'Chi tiết','Reduce speed of rainwater running off hard surfaces.'),
Q('What is needed for healthy trees?','Suitable soil and space',['Painted pavement','Deep roads','Indoor lighting'],'Chi tiết','Require suitable soil and enough space.'),
Q('Why choose species carefully?','Some may damage pavement',['They all need identical care','Trees cannot grow in towns','They create more traffic'],'Nguyên nhân','Wrong species can damage pavement.')
]),
L('An important feature of learning is feedback. Effective feedback tells a student what is already working and what to improve next. It is more useful when it is specific rather than general. For example, a teacher might point out that a paragraph needs a clearer topic sentence. Students also need time to act on the advice; simply receiving comments does not guarantee improvement.',[
Q('What is the lecture about?','Effective learning feedback',['Exam registration','Classroom furniture','Language history'],'Ý chính','An important feature of learning is feedback.'),
Q('What makes feedback more useful?','Specific advice',['General praise only','Longer grades','More homework'],'Paraphrase','More useful when specific.'),
Q('What example is mentioned?','A clearer topic sentence',['A louder voice','A faster computer','A shorter course'],'Chi tiết','The paragraph needs a clearer topic sentence.'),
Q('What do students need after feedback?','Time to act on it',['A new school','A higher score immediately','More comments only'],'Chi tiết','Students also need time to act.'),
Q('What is the final point?','Comments alone do not guarantee progress',['All comments are harmful','Feedback replaces practice','Grades are unnecessary'],'Suy luận','Receiving comments does not guarantee improvement.')
])
]
];
const readingExtra=[
[
R('Community repair cafés are places where people can bring broken household items and learn how to fix them with volunteer help. Unlike shops that simply replace damaged goods, these cafés encourage visitors to understand how products work. The aim is not only to reduce waste but also to share practical knowledge and strengthen local relationships.',[
Q('What is the main idea?','Repair cafés help people repair items and share skills',['All shops should close','Volunteers buy new products','Broken goods are always unsafe'],'Ý chính','The passage describes purpose and benefits of repair cafés.'),
Q('What do volunteers do?','Help visitors repair items',['Sell all items','Collect rent','Teach cooking'],'Tìm chi tiết','Visitors fix items with volunteer help.'),
Q('“Strengthen” is closest to ___.','make stronger',['remove','measure','hide'],'Từ trong ngữ cảnh','Strengthen = làm mạnh hơn.'),
Q('The cafés aim to reduce waste.','True',['False','Not Given'],'True/False/Not Given','The aim is to reduce waste.'),
Q('What benefit goes beyond reducing waste?','Sharing knowledge and connecting neighbours',['Lower train fares','More factories','Fewer teachers'],'Paraphrase','Share knowledge and strengthen local relationships.')
]),
R('Many students assume that reading more quickly always saves time. In fact, flexible reading is often more efficient. A learner might skim a chapter to identify its argument, scan a table for a date, and then read one paragraph carefully when detailed understanding is necessary. Each approach serves a different purpose, and experienced readers adjust their speed accordingly.',[
Q('What is the main point?','Readers should adapt their technique to their purpose',['Readers should always speed up','Tables are harder than chapters','Slow reading is never useful'],'Ý chính','Flexible reading is often more efficient.'),
Q('When might a learner scan?','To find a date',['To analyse the whole argument','To translate every word','To memorise a chapter'],'Scanning','Scan a table for a date.'),
Q('“Accordingly” means ___.','in a way that fits the situation',['by accident','without thinking','very slowly'],'Từ trong ngữ cảnh','Accordingly = phù hợp với tình huống.'),
Q('The passage recommends careful reading when details matter.','True',['False','Not Given'],'True/False/Not Given','Read carefully when detail is necessary.'),
Q('What can be inferred?','One reading speed does not suit every task',['Skimming never matters','Fast readers never understand','All tasks require a dictionary'],'Suy luận','Each approach serves a different purpose.')
])
],[
R('The City Arts Centre opens Tuesday to Sunday from 10 a.m. to 6 p.m. Tickets for the main exhibition cost £8, but students with a valid card pay £5. The sculpture workshop starts at 2 p.m. every Saturday in Studio B. Advance booking is required for the workshop; visitors may buy exhibition tickets on arrival.',[
Q('Which day is the centre closed?','Monday',['Tuesday','Saturday','Sunday'],'Scanning','Open Tuesday to Sunday.'),
Q('What is the student ticket price?','£5',['£8','£12','Free'],'Tìm chi tiết','Students with a valid card pay £5.'),
Q('Where is the workshop?','Studio B',['Studio A','Main gallery','Reception'],'Scanning','In Studio B.'),
Q('When does the workshop start?','2 p.m.',['10 a.m.','6 p.m.','5 p.m.'],'Scanning','Starts at 2 p.m.'),
Q('Which activity requires advance booking?','Sculpture workshop',['Main exhibition','Buying lunch','Visiting reception'],'Tìm chi tiết','Advance booking required for workshop.')
]),
R('Notice: The student language exchange meets on Mondays from 5:30 to 7 p.m. in Room 204. New members should complete the online form by Friday at noon. The first meeting is free; later meetings cost £2 each to cover materials. If you cannot attend, email the organiser at least one day before your session.',[
Q('When does the exchange begin?','5:30 p.m.',['7 p.m.','12 noon','2:04 p.m.'],'Scanning','From 5:30 to 7 p.m.'),
Q('Where?','Room 204',['Room 240','Room 24','Online only'],'Scanning','In Room 204.'),
Q('What is the registration deadline?','Friday at noon',['Monday evening','Friday evening','Saturday morning'],'Tìm chi tiết','By Friday at noon.'),
Q('How much is the first meeting?','Free',['£2','£5','£7'],'Scanning','The first meeting is free.'),
Q('What should absent members do?','Email at least a day ahead',['Pay £10','Call after the session','Send a friend'],'Tìm chi tiết','Email at least one day before.')
])
],[
R('A pilot programme offered free reusable cups to 200 students in September. Participants could return their cups to three cafés on campus. By December, the cafés reported using fewer disposable cups, but the report did not include figures for water use. The programme will continue next term with the same number of return points.',[
Q('The programme began in September.','True',['False','Not Given'],'True/False/Not Given','Explicitly says in September.'),
Q('Students paid for their first reusable cup.','False',['True','Not Given'],'True/False/Not Given','Cups were free.'),
Q('The report included figures for water use.','False',['True','Not Given'],'True/False/Not Given','It did not include water-use figures.'),
Q('Most participants were first-year students.','Not Given',['True','False'],'True/False/Not Given','No year-group data.'),
Q('There will be more return points next term.','False',['True','Not Given'],'True/False/Not Given','Same number of return points.')
]),
R('A local museum introduced evening opening hours on Thursdays in June. The trial lasted eight weeks, and visitors were able to attend without booking. A survey found that several visitors came after work. The museum has not yet decided whether to keep the evening hours permanently.',[
Q('Evening opening took place on Thursdays.','True',['False','Not Given'],'True/False/Not Given','Thursdays in June.'),
Q('The trial lasted six weeks.','False',['True','Not Given'],'True/False/Not Given','Eight weeks.'),
Q('Visitors had to book in advance.','False',['True','Not Given'],'True/False/Not Given','Attend without booking.'),
Q('The museum sold more souvenirs during the trial.','Not Given',['True','False'],'True/False/Not Given','No souvenir sales data.'),
Q('A permanent schedule has been confirmed.','False',['True','Not Given'],'True/False/Not Given','Not yet decided.')
])
],[
R('Although digital portfolios are easy to distribute, employers often value evidence of the process behind finished work. A sequence of early sketches can reveal how a designer explored alternatives and responded to constraints. A polished image alone may conceal these decisions. For this reason, some applicants include concise annotations explaining their choices rather than displaying only final images.',[
Q('What does “conceal” mean?','hide',['improve','create','count'],'Từ trong ngữ cảnh','Conceal = che giấu.'),
Q('Why show early sketches?','They reveal the thought process',['They make the file smaller','They guarantee a job','They replace all final work'],'Suy luận','Early sketches reveal exploration and choices.'),
Q('What are annotations for?','Explaining decisions',['Removing images','Listing passwords','Adding advertisements'],'Tìm chi tiết','Annotations explain choices.'),
Q('The author implies that a finished image ___.','may not show all design decisions',['is always poor','should never be used','has no visual value'],'Suy luận','May conceal decisions.'),
Q('Which title best fits?','Showing your design process',['Selling computer software','How to avoid sketches','The history of paper'],'Ý chính','Evidence of the process behind finished work.')
]),
R('Research on study habits suggests that spreading practice across several days can help retention. When learners return to material after a short gap, attempting to recall it may be more difficult than rereading it immediately. Yet this effort can be useful: it reveals which ideas are still fragile. The aim is not to make learning unnecessarily hard but to use difficulty at a manageable level.',[
Q('“Retention” means ___.','keeping information in memory',['losing motivation','studying faster','writing neatly'],'Từ trong ngữ cảnh','Retention = khả năng lưu giữ thông tin.'),
Q('Why can recall after a gap be useful?','It shows what is not well remembered',['It removes the need for study','It guarantees full marks','It makes rereading compulsory'],'Suy luận','Reveals fragile ideas.'),
Q('What does “fragile” suggest?','Not yet secure',['Expensive','Very long','Completely correct'],'Từ trong ngữ cảnh','Ideas still fragile = chưa chắc.'),
Q('What is recommended?','Manageable difficulty',['Maximum difficulty at all times','Never revisiting material','Only rereading immediately'],'Paraphrase','Use difficulty at a manageable level.'),
Q('What is the central idea?','Spaced recall can support learning',['Learning must be effortless','Memory cannot improve','Long sessions are always best'],'Ý chính','Spread practice and attempt recall.')
])
]
];
const writingExtra=[
['Write 6–8 sentences about your weekend, a hobby and your plans for next week. Use because and at least one future expression.','Write 6–8 sentences about a person you admire and why. Use present simple and at least one adjective.','Describe your study space and daily study habits in 6–8 complete sentences.'],
['Should university students have part-time jobs? Write a PEEL paragraph explaining one clear opinion.','Is learning a language online a good idea? Write a PEEL paragraph with a specific example.','Do city parks improve people’s lives? Develop one clear PEEL paragraph.'],
['The table shows visits to three museums: Art 2020: 40,000, 2025: 52,000; History 2020: 35,000, 2025: 31,000; Science 2020: 22,000, 2025: 47,000. Summarise key features and compare.','The table shows transport use in a city in 2015 and 2025 (%): bus 30→38; car 50→42; cycling 10→15; walking 10→5. Summarise the main features and make comparisons.','A library recorded loans by type in 2022 and 2025: fiction 1,200→1,500; non-fiction 900→700; e-books 300→950. Write an overview and comparisons.'],
['Some people think university education should be free for everyone. To what extent do you agree or disagree?','Some people believe working from home is better than working in an office. To what extent do you agree or disagree?','Some people believe public transport should be prioritised over private vehicles. To what extent do you agree or disagree?'],
['Some people prefer living in a large city, while others prefer a small town. Discuss both views and give your opinion.','Many young people struggle to manage their time effectively. What are the causes, and what solutions could help?','Some people believe online learning can replace classrooms, while others disagree. Discuss both views and give your opinion.']
];
const speakingExtra=[
['1. Do you prefer studying in the morning or evening? 2. What kind of art do you enjoy? 3. How often do you use English?','1. Where do you live? 2. What do you enjoy about your neighbourhood? 3. Do you like meeting new people?','1. What is your favourite day of the week? 2. Do you make plans? 3. What do you do to relax?'],
['Read aloud: The shops close at six. My sister finished her project. I want to improve my pronunciation. Then describe what sounds are difficult.','Read aloud: The students packed their bags. We worked on a challenging task. Technology changes quickly. Pay attention to final consonants.','Read aloud: I have an appointment on Thursday. She takes a bus to college. Creative ideas require practice. Focus on stress and linking.'],
['Describe a place you enjoy visiting. Say where it is, when you go there, what you do and why it is special.','Describe a project you are proud of. Explain what you made, how you worked on it, what was difficult and how you felt.','Describe a book, film or artwork that influenced you. Say what it was, when you discovered it and why it mattered.'],
['Why do some people prefer public transport? How can cities encourage its use? Are there disadvantages?','Do you think creative skills are important in the workplace? How can schools help? What might change in the future?','How has the internet changed communication? What benefits and problems does it bring? How can people use it responsibly?']
];
const grammarOriginal=course.Grammar.map(l=>({...l,qs:l.qs.slice()}));
const lessonOriginal=Object.fromEntries(Object.entries(course).map(([id,ls])=>[id,ls.map(l=>({...l,qs:l.qs?.slice()}))]));
function variantLesson(id,i,n){let base=lessonOriginal[id][i];if(!n)return {...base};if(id==='Grammar'){let bank=grammarExtra[i];return {...base,qs:bank.slice((n-1)*3,n*3),task:base.task?'Use the grammar from this exercise to write three original sentences about your own life.':undefined}}if(id==='Listening')return {...base,...listeningExtra[i][n-1]};if(id==='Reading')return {...base,...readingExtra[i][n-1]};return {...base,prompt:(id==='Writing'?writingExtra:speakingExtra)[i][n-1]}}
function lessonVariantCount(id){return id==='Writing'||id==='Speaking'?4:3}
const baseDiagnostic={title:'Đề A · Nền tảng',questions:JSON.parse(JSON.stringify(test)),audio:listeningPassages.slice(),read:readingPassages.slice(),write:writingPrompt,speak:speakingPrompts.slice()};
const diagnosticVocab=[
[
Q('Can you ___ me your notebook?','lend',['borrow','take up','keep'],'Từ dễ nhầm','Lend = cho mượn.'),Q('He made an ___ to see the doctor.','appointment',['assignment','argument','achievement'],'Collocations','Make an appointment = đặt lịch hẹn.'),Q('Someone who creates buildings is an ___.','architect',['accountant','electricity','audience'],'Nghề nghiệp','Architect = kiến trúc sư.'),Q('The bus arrived late because of a ___.','delay',['discount','degree','design'],'Nghĩa trong ngữ cảnh','Delay = sự trì hoãn.'),Q('I need to ___ a choice.','make',['do','take','give'],'Collocations','Make a choice = đưa ra lựa chọn.'),Q('The word “beneficial” means ___.','helpful',['harmful','unusual','expensive'],'Paraphrasing','Beneficial = hữu ích.'),Q('We should reduce plastic ___.','waste',['weather','wealth','wages'],'Môi trường','Plastic waste = rác thải nhựa.'),Q('She is interested ___ art.','in',['on','at','with'],'Collocations','Interested in + danh từ.'),Q('The data are “reliable”. This means ___.','trustworthy',['unavailable','unrelated','temporary'],'Học thuật','Reliable = đáng tin cậy.'),Q('“Acquire” is closest in meaning to ___.','obtain',['avoid','reduce','forget'],'Paraphrasing','Acquire = obtain.')
],
[
Q('I need to ___ some money from my sister.','borrow',['lend','sell','donate'],'Từ dễ nhầm','Borrow = mượn.'),Q('I usually ___ my homework after dinner.','do',['make','have','take'],'Collocations','Do homework.'),Q('An “assignment” is ___.','a task to complete',['a holiday','a ticket','a meal'],'Học tập','Assignment = bài được giao.'),Q('She was exhausted after work. “Exhausted” means ___.','very tired',['very excited','angry','hungry'],'Nghĩa trong ngữ cảnh','Exhausted = kiệt sức.'),Q('We need to ___ progress.','make',['do','give','put'],'Collocations','Make progress.'),Q('“Affordable” means ___.','not too expensive',['very rare','not available','very modern'],'Paraphrasing','Affordable = vừa túi tiền.'),Q('Solar energy is a ___ resource.','renewable',['limited only','polluted','temporary'],'Môi trường','Renewable = tái tạo.'),Q('She is responsible ___ the project.','for',['at','in','on'],'Collocations','Responsible for.'),Q('The report provides “evidence”. This is ___.','information supporting a claim',['a random guess','a personal hobby','a deadline'],'Học thuật','Evidence = bằng chứng.'),Q('“Mitigate” is closest in meaning to ___.','reduce harm',['create harm','ignore harm','measure only'],'Paraphrasing','Mitigate = giảm tác động xấu.')
]
];
function newDiagnostic(n){if(!n)return baseDiagnostic;const k=n-1,a=listeningExtra[0][k],b=listeningExtra[2+k][k],c=readingExtra[1][k],d=readingExtra[3][k];const grammar=[grammarExtra[0][k*3],grammarExtra[1][k*3],grammarExtra[2][k*3],grammarExtra[3][k*3],grammarExtra[4][k*3],grammarExtra[5][k*3],grammarExtra[6][k*3],grammarExtra[6][k*3+1],grammarExtra[7][k*3],grammarExtra[7][k*3+1]];return {title:n===1?'Đề B · Học tập & đời sống':'Đề C · Học tập & xã hội',questions:{Vocabulary:diagnosticVocab[k],Grammar:grammar,Listening:[...a.qs,...b.qs],Reading:[...c.qs,...d.qs]},audio:[a.audio,b.audio],read:[c.passage,d.passage],write:[writingExtra[3][0],writingExtra[3][1]][k]+' Write 120–180 words.',speak:[speakingExtra[0][k],speakingExtra[2][k],speakingExtra[3][k]]}}
