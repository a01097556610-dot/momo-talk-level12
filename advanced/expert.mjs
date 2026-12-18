// Original simulated educational scenarios, not live reports or official exam items.
const news=[
['원격 진료','A rural clinic has introduced video consultations. Patients travel less, but some need help using the technology.','healthcare access'],
['홍수 안전','Heavy rain has caused several roads to close. Officials ask residents to avoid low-lying areas and follow local safety notices.','public safety'],
['전기버스','A town has replaced ten older buses with electric vehicles. The transport office will monitor air quality and operating costs.','clean transport'],
['도서관 연장','A public library will stay open two hours later on weekdays. Students welcome the change, while managers are reviewing staffing needs.','public services'],
['식품 기부','A neighborhood market is donating unsold food to a community center. Volunteers check expiration dates before distributing meals.','food waste'],
['해안 연구','Researchers are monitoring coastal water temperatures to understand seasonal changes. Their findings will inform a marine conservation project.','environmental research'],
['학교 급식','A school has added locally grown vegetables to its lunch menu. The trial aims to improve variety and support nearby farms.','school meals'],
['철도 공사','A station renovation has temporarily moved some train departures. Passengers are advised to check the new platform signs.','travel disruption'],
['청년 채용','A local company is offering paid apprenticeships for young job seekers. The program combines workplace training with classroom learning.','employment'],
['재생에너지','A university has installed solar panels on its gym roof. Staff will compare monthly electricity use before and after installation.','renewable energy'],
['박물관 개관','A museum has opened an interactive exhibition about local history. Visitors can explore archived photographs and recorded interviews.','cultural heritage'],
['자전거 도로','New bicycle lanes link three neighborhoods to the town center. Planners expect safer routes but will collect feedback from residents.','urban mobility'],
['고령층 디지털 교육','A community center is offering free smartphone classes for older adults. Volunteers teach messaging and safe use of online services.','digital inclusion'],
['교육 기술','A school is testing digital study tools in two classrooms. Teachers will review learning results and privacy concerns before expanding the trial.','education technology'],
['공원 복원','A damaged riverside path has been reopened after repairs. The park authority has installed new drainage and signs.','public space'],
['물 절약','A regional water agency is asking households to report leaking pipes. It says early repairs could reduce unnecessary water loss.','water conservation'],
['공동 연구','Two universities have agreed to share laboratory resources. Their partnership focuses on energy storage and practical research skills.','research partnership'],
['교통 요금','A transit operator is testing discounted tickets outside peak hours. It will examine whether the policy reduces crowding.','transport policy'],
['응급 대피 훈련','A town conducted an emergency evacuation drill at its community hall. Organizers will use feedback to improve accessibility.','preparedness'],
['보도 종합','Several local organizations are coordinating a weekend clean-up near the river. Organizers will provide equipment, and volunteers will record the amount of waste collected.','community action']
];
const tours=[
['한국 여행 환영','Welcome visitors to South Korea, introduce yourself and describe the day’s itinerary.','Welcome to South Korea. My name is Alex, and I will be your guide today. We will visit a museum before lunch.'],
['경복궁','Introduce the main royal palace of the Joseon dynasty and explain respectful visitor behavior.','Gyeongbokgung was a principal palace of the Joseon dynasty. Please stay on marked paths and respect protected areas.'],
['전통시장','Explain how to explore a traditional market and ask vendors about prices politely.','At a market, you can explore local foods and handmade products. Ask politely before taking photographs.'],
['한옥','Describe the features of a traditional Korean house and explain quiet conduct in a residential area.','Hanok are traditional Korean houses. Many have wooden frames and tiled roofs. Please keep your voice down near homes.'],
['한국 음식','Recommend a meal and explain how visitors can communicate dietary preferences.','Bibimbap combines rice with various toppings. Tell restaurant staff if you have an allergy or dietary restriction.'],
['박물관','Describe the purpose of a history museum and how to enjoy an exhibition.','Museums preserve and interpret objects from the past. Check the exhibition labels and follow photography rules.'],
['대중교통','Explain how to use a subway and check the correct direction.','Check the line, platform direction and station name before boarding. Leave priority seats available for passengers who need them.'],
['해안 산책','Welcome guests to a coastal walk and give appropriate general safety guidance.','Stay on the designated path, follow posted signs and avoid slippery rocks. We will meet at the information board.'],
['산책로','Describe how guests should prepare for a short walking tour.','Wear comfortable shoes, bring water and stay with the group. Tell your guide if you need a rest.'],
['차 문화','Explain how to enjoy a tea experience respectfully.','A tea experience is an opportunity to slow down and appreciate aroma and conversation. Follow the host’s guidance.'],
['전통 공연','Introduce a traditional performance and explain etiquette.','The performance presents traditional music and dance. Please silence your phone and follow the venue’s recording rules.'],
['야시장','Describe food choices and arrange a group meeting point.','Try small portions at different stalls. We will regroup at the marked meeting point after exploring.'],
['기념품','Offer practical guidance on selecting locally made souvenirs.','Look for the maker’s information and compare prices. Ask the seller how to care for your purchase.'],
['비 오는 날','Offer an indoor alternative when a walking tour is affected by rain.','Because of the rain, we can visit the indoor gallery instead. I will explain the revised schedule.'],
['시간 관리','Explain how to handle a delay while maintaining a positive tour experience.','We are running a little late. We will shorten the next stop so that everyone can enjoy lunch on time.'],
['식이 제한','Respond to a guest asking for a vegetarian option.','Thank you for letting me know. I will check the available ingredients with the restaurant staff.'],
['분실물','Explain how to help a guest who has misplaced an item.','Let us check the last place you visited and contact the venue’s information desk.'],
['문화 비교','Explain a local custom without assuming every guest shares the same background.','Customs can vary between families and regions. Our aim is to explain the context and answer questions respectfully.'],
['접근성','Offer alternative routes for visitors who need easier access.','We can use the accessible entrance and take breaks along the way. Please let me know what works for you.'],
['작별 인사','Close a tour, recap its highlights and invite respectful feedback.','Thank you for joining today’s tour. We explored local history and everyday culture. I hope you enjoyed the experience.']
];
const academic=[
['대학 생활','What change would improve university life, and why?','A university is considering longer library hours or more student clubs.','student wellbeing'],
['영향을 준 교사','Describe a teacher who influenced you and explain what made them effective.','A mentor can help a learner gain confidence through feedback and encouragement.','personal influence'],
['온라인 학습','Do the benefits of online learning outweigh its disadvantages?','Online lessons provide flexibility, but some students lack reliable internet or motivation.','balanced argument'],
['공공 교통','Should cities invest more in public transport?','A city can improve bus routes or expand roads, but has a limited budget.','policy justification'],
['팀 활동','Describe a time you worked in a team and evaluate its results.','Teams with clear roles may avoid duplicated work and misunderstandings.','past experience'],
['환경 책임','Should individuals or governments take greater responsibility for environmental protection?','Households can change habits, while governments can influence infrastructure.','compare responsibilities'],
['문화 경험','Describe a cultural experience that changed the way you think.','Encountering unfamiliar traditions can encourage curiosity and empathy.','reflective narrative'],
['직업 선택','What should people consider when choosing a career?','Salary, interests, stability and opportunities for growth may conflict.','compare priorities'],
['시간 관리','Explain how students can manage competing deadlines.','A student has three assignments and a part-time job in the same week.','problem and solution'],
['기술 의존','Does technology make communication better or worse?','Messaging supports distant friendships, but some conversations lose nuance.','counterargument'],
['운동 습관','Should schools provide more opportunities for physical activity?','A timetable change could add activity time but reduce other classes.','weigh alternatives'],
['독서','Describe a book or article that had an impact on you.','Reading can introduce readers to ideas outside their daily experience.','specific example'],
['고향 변화','How has your hometown changed, and how do you feel about it?','New services can create convenience while affecting the character of a neighborhood.','change over time'],
['자원봉사','Should volunteer work be a requirement for graduation?','Service learning may benefit communities, although compulsory participation raises concerns.','qualified position'],
['외국어 학습','What is the most effective way to learn another language?','Students may combine conversation practice, independent study and feedback.','practical examples'],
['실패 경험','Describe a challenging experience and what you learned from it.','A setback can reveal gaps in preparation and lead to a different strategy.','cause and effect'],
['대중매체','How should people evaluate information they encounter online?','Sources can differ in evidence, purpose, accuracy and viewpoint.','evaluate evidence'],
['도시와 농촌','Compare living in a large city and a rural community.','Cities offer many services, while smaller communities may have fewer crowds and different opportunities.','compare and contrast'],
['교육 우선순위','Should schools emphasize practical skills more than examinations?','Assignments can assess knowledge, but real-world projects may develop other skills.','support a position'],
['미래 사회','What skills will be particularly valuable in future workplaces?','Changing job requirements may increase demand for adaptability and communication.','reasoned prediction']
];
const business=[
['회의 공지','Our team meeting will begin on Friday at nine in Conference Room B. Please bring your updated project notes.','Read the announcement clearly, then explain the time, place and preparation.'],
['공항 체크인','Travelers are queuing at a check-in counter. A staff member checks passports while another helps a passenger with luggage.','Describe the scene in present continuous and explain what may happen next.'],
['예약 변경','A client cannot attend the original appointment and is available the following morning.','Call the client, offer a new appointment and confirm the date and time.'],
['상품 문의','A customer wants to know the price, delivery date and return policy for a product.','Ask three polite questions covering price, delivery and returns.'],
['업무 소개','You recently joined an office and are meeting a colleague from another department.','Introduce yourself and explain your current responsibilities.'],
['전화 메시지','A caller asks for a manager who is currently in a meeting.','Offer to take a message and confirm the caller’s preferred contact time.'],
['배송 문제','An order arrived two days late and one item is missing.','Explain the issue politely and request a practical solution.'],
['사진 묘사: 사무실','Several coworkers are reviewing documents at a meeting table. One is pointing at a chart.','Describe three actions and the setting.'],
['일상 경험','Your neighborhood has a popular park and a small shopping area.','Describe your neighborhood and explain what you like about it.'],
['교통 이용','You need to travel to another city for a meeting. There are train and bus options.','Compare the options and recommend one with reasons.'],
['호텔 요청','You have a reservation but your room is not ready when you arrive.','Explain the situation and ask about luggage storage and check-in.'],
['발표 준비','A team must present results on Thursday. The slides need final review by Wednesday.','Summarize the timeline and assign two imaginary tasks.'],
['직장 문제 해결','A printer stops working just before an important presentation.','Describe the problem and propose a backup plan.'],
['식당 예약','A group of six needs a table on Saturday evening, including one vegetarian guest.','Make a reservation and ask about dietary options.'],
['자기 경험','You tried a new hobby recently and found one part difficult.','Describe the experience and how you overcame the difficulty.'],
['업무 일정표','The training starts at 10 a.m., lunch is at noon, and the workshop takes place at 1:30 p.m.','Answer questions about the schedule and explain the sequence.'],
['의견 제시','Some employees prefer flexible working hours, while others value a fixed schedule.','Choose a policy and support your choice with two reasons.'],
['도움 요청','A colleague needs help finishing a report before the deadline.','Offer help, clarify the task and agree on a realistic next step.'],
['여행 문제 대처','Your flight has been delayed and you might miss a connecting train.','Explain the situation and ask for available alternatives.'],
['종합 직무 대화','A visiting client arrives next week. The meeting room, travel arrangements and lunch must be confirmed.','Give a clear spoken update and confirm three details.']
];
const interpreting=[
['환경 보호','We must work together to protect the environment for future generations.','우리는 미래 세대를 위해 환경을 보호하고 함께 노력해야 합니다.','우리나라는 지속 가능한 에너지 연구를 위해 국제 협력을 확대하고 있습니다.','Our country is expanding international cooperation on sustainable energy research.'],
['교육 협력','The program will support teachers who share effective learning resources across borders.','이 프로그램은 국경을 넘어 효과적인 학습 자료를 공유하는 교사들을 지원할 것입니다.','우리는 학생들의 교류 기회를 확대하고자 합니다.','We aim to expand opportunities for student exchange.'],
['공중 보건','The regional health center will provide information in several languages to improve access to services.','지역 보건소는 서비스 접근성을 높이기 위해 여러 언어로 정보를 제공할 것입니다.','보건 정보는 누구나 쉽게 이해할 수 있어야 합니다.','Health information should be easy for everyone to understand.'],
['기후 변화','Cities need reliable data to prepare for the effects of changing weather patterns.','도시는 변화하는 기상 패턴의 영향에 대비하기 위해 신뢰할 수 있는 자료가 필요합니다.','우리는 장기적인 기후 대응 전략을 마련해야 합니다.','We must develop a long-term climate response strategy.'],
['교통 정책','The proposal aims to improve public transport without increasing costs for low-income passengers.','이 제안은 저소득 승객의 비용을 늘리지 않고 대중교통을 개선하는 것을 목표로 합니다.','새로운 노선은 외곽 지역의 이동 편의를 높일 것입니다.','The new route will improve mobility in outlying areas.'],
['문화 교류','Cultural exchange encourages people to understand traditions from different perspectives.','문화 교류는 사람들이 다양한 관점에서 전통을 이해하도록 장려합니다.','문화적 차이를 존중하는 태도가 중요합니다.','It is important to respect cultural differences.'],
['디지털 접근','The project will make public information easier to access for people with limited digital skills.','이 사업은 디지털 기술이 부족한 사람들이 공공 정보에 더 쉽게 접근하도록 할 것입니다.','모든 시민에게 공정한 접근 기회를 제공해야 합니다.','We should provide equal access opportunities to all citizens.'],
['과학 연구','The researchers agreed to share their findings after checking the accuracy of the data.','연구자들은 자료의 정확성을 확인한 뒤 연구 결과를 공유하기로 합의했습니다.','연구의 신뢰성을 높이려면 자료를 투명하게 공개해야 합니다.','To improve research reliability, data must be disclosed transparently.'],
['재난 대비','Communities should practice emergency procedures before a natural disaster occurs.','지역 사회는 자연재해가 발생하기 전에 비상 절차를 연습해야 합니다.','안전 안내는 모든 주민에게 전달되어야 합니다.','Safety instructions must reach all residents.'],
['농업','Farmers are testing methods that reduce water use while maintaining the quality of their crops.','농부들은 작물의 품질을 유지하면서 물 사용을 줄이는 방법을 시험하고 있습니다.','지속 가능한 농업은 미래의 식량 안보에 기여합니다.','Sustainable agriculture contributes to future food security.'],
['일자리','The training scheme is designed to help workers adapt to changing job requirements.','이 교육 제도는 노동자들이 변화하는 직무 요구에 적응하도록 돕기 위해 마련되었습니다.','정부와 기업은 직업 교육에 협력할 필요가 있습니다.','Governments and businesses need to cooperate on vocational training.'],
['도시 계획','Public spaces should be designed so that people of different ages can use them comfortably.','공공 공간은 다양한 연령대의 사람들이 편안하게 이용할 수 있도록 설계되어야 합니다.','도시 계획에 주민들의 의견을 반영해야 합니다.','Residents’ views should be reflected in urban planning.'],
['기업 협력','The two companies will review the agreement before deciding whether to expand their partnership.','두 회사는 협력 관계를 확대할지 결정하기 전에 협약을 검토할 것입니다.','협력의 조건은 명확하고 공정해야 합니다.','The terms of cooperation should be clear and fair.'],
['관광','Responsible tourism can support local businesses while protecting cultural heritage.','책임 있는 관광은 문화유산을 보호하면서 지역 기업을 지원할 수 있습니다.','방문객은 지역의 규칙과 관습을 존중해야 합니다.','Visitors should respect local rules and customs.'],
['해양 보전','The committee recommended reducing plastic waste and monitoring changes in coastal ecosystems.','위원회는 플라스틱 폐기물을 줄이고 해안 생태계의 변화를 관찰할 것을 권고했습니다.','해양 생태계를 보호하려면 공동의 노력이 필요합니다.','Protecting marine ecosystems requires joint efforts.'],
['사회 복지','The new service will help families find information about available support programs.','새로운 서비스는 가족들이 이용할 수 있는 지원 프로그램 정보를 찾도록 도울 것입니다.','지원은 필요한 사람들에게 적절한 시기에 제공되어야 합니다.','Support should be provided to those who need it at the appropriate time.'],
['연구 윤리','Participants must understand the purpose of the study before giving consent.','참여자는 동의하기 전에 연구의 목적을 이해해야 합니다.','개인정보 보호는 모든 연구에서 중요한 원칙입니다.','Protecting personal information is an important principle in all research.'],
['에너지 전환','The report highlights the importance of investing in clean energy and training skilled workers.','보고서는 청정 에너지에 투자하고 숙련 노동자를 양성하는 것의 중요성을 강조합니다.','에너지 전환은 지역 사회의 의견을 고려해야 합니다.','The energy transition should take local communities’ views into account.'],
['국제 협상','Delegates agreed to continue discussions until they could identify a mutually acceptable solution.','대표단은 상호 수용 가능한 해결책을 찾을 때까지 논의를 계속하기로 합의했습니다.','각국은 서로의 우려를 이해하고 공통점을 찾아야 합니다.','Countries should understand each other’s concerns and find common ground.'],
['국제회의 종합','As the world changes, our shared responsibility is to exchange knowledge and respect different perspectives.','세계가 변화함에 따라 지식을 공유하고 다양한 관점을 존중하는 것은 우리의 공동 책임입니다.','오늘의 논의가 장기적인 국제 협력으로 이어지기를 바랍니다.','We hope today’s discussion will lead to long-term international cooperation.']
];
export function expertLessons(level){
 const sources={23:['CNN 뉴스 앵커',news],24:['국제 관광 가이드',tours],25:['IELTS·TOEFL 말하기 연습',academic],26:['TOEIC·OPIc 말하기 연습',business],27:['국제회의 통역',interpreting]};
 const [name,rows]=sources[level];
 const lessons=rows.map((r,i)=>{
   const [title,a,b,c,d]=r;const base={day:i+1,title,headline:'',phrase:'',meaning:'',passage:'',question:''};
   if(level===23)return {...base,headline:title,passage:a,question:'Present a clear news update, including the key event, its impact and any uncertainty.',phrase:b,meaning:'중립적인 뉴스 표현'};
   if(level===24)return {...base,passage:b,question:a,phrase:'visitor guidance',meaning:'방문객 안내와 문화 설명'};
   if(level===25)return {...base,passage:b,question:a,phrase:c,meaning:'응답 구성·근거·구체적 예'};
   if(level===26)return {...base,passage:a,question:b,phrase:'clear and practical response',meaning:'요청·정보 전달·상황 해결'};
   return {...base,passage:a,question:'Interpret the English statement into Korean.',phrase:'accuracy and completeness',meaning:'의미, 수치, 시제, 양태 보존',koSource:c,koModel:b,enModel:d};
 });
 return {level,name,lessons};
}
